import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  X, 
  Send, 
  CheckCircle, 
  Clock, 
  Wrench, 
  RefreshCw,
  Calendar,
  CreditCard,
  BarChart3,
  FileText,
  Star,
  Phone,
  Mic,
  ArrowLeft,
  Zap,
  Home,
  ChevronRight,
  UserCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  managerConversationTree, 
  technicianQuickActions, 
  ConversationNode 
} from './chat/conversationTree';

// Chat message type
type ChatMessage = {
  id: number;
  text: string;
  sender: 'user' | 'support';
  timestamp: Date;
  isOption?: boolean;
};

type UserRole = 'technician' | 'manager' | null;

interface EnhancedLiveChatWidgetProps {
  userRole?: UserRole;
  userName?: string;
  currentBooking?: {
    endTime?: Date;
    requiresExtension?: boolean;
  };
}

// Recent actions storage
const MAX_RECENT_ACTIONS = 3;

export default function EnhancedLiveChatWidget({ 
  userRole = 'manager', 
  userName = 'Guest',
  currentBooking 
}: EnhancedLiveChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState<number | null>(null);
  const [showEndConfirm, setShowEndConfirm] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Navigation state
  const [breadcrumbs, setBreadcrumbs] = useState<string[]>([]);
  const [currentNode, setCurrentNode] = useState<ConversationNode | null>(null);
  const [recentActions, setRecentActions] = useState<Array<{id: string, label: string}>>([]);
  
  // Message ID counter to ensure unique keys
  const messageIdRef = useRef(0);

  // Get conversation tree based on role
  const conversationTree = userRole === 'technician' ? technicianQuickActions : managerConversationTree;

  // Initialize greeting based on user role
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting = getPersonalizedGreeting();
      setMessages([
        {
          id: Date.now(),
          text: greeting,
          sender: 'support',
          timestamp: new Date()
        }
      ]);
      // Reset navigation
      setBreadcrumbs([]);
      setCurrentNode(null);
    }
  }, [isOpen]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Check if extension is needed
  useEffect(() => {
    if (currentBooking?.requiresExtension && isOpen && messages.length === 1) {
      setTimeout(() => {
        addSupportMessage("⏰ I noticed your shift is ending in 30 minutes. Would you like to extend your rental?");
      }, 2000);
    }
  }, [currentBooking, isOpen]);

  const getPersonalizedGreeting = () => {
    if (userRole === 'technician') {
      return `Hi ${userName}! 👋 I'm here to help you on-site. What do you need?`;
    } else {
      return `Hi ${userName}! 👋 How can we assist you with your generator rental today?`;
    }
  };

  const addSupportMessage = (text: string, isOption: boolean = false) => {
    const supportMessage: ChatMessage = {
      id: messageIdRef.current++,
      text,
      sender: 'support',
      timestamp: new Date(),
      isOption
    };
    setMessages(prev => [...prev, supportMessage]);
  };

  const addUserMessage = (text: string) => {
    const userMessage: ChatMessage = {
      id: messageIdRef.current++,
      text,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
  };

  const handleOptionClick = (nodeId: string, node: ConversationNode) => {
    // Add user's selection to chat
    addUserMessage(node.label);
    
    // Update breadcrumbs
    setBreadcrumbs(prev => [...prev, nodeId]);
    
    // Add to recent actions (only for top-level actions)
    if (breadcrumbs.length === 0) {
      setRecentActions(prev => {
        const updated = [{ id: nodeId, label: node.label }, ...prev.filter(a => a.id !== nodeId)];
        return updated.slice(0, MAX_RECENT_ACTIONS);
      });
    }
    
    setIsTyping(true);
    
    // Simulate response delay
    setTimeout(() => {
      // Add bot's message
      if (node.message) {
        addSupportMessage(node.message);
      }
      
      // Handle actions
      if (node.action === 'complete') {
        // Action completed, show return to topics
        setCurrentNode(null);
      } else if (node.action === 'escalate') {
        addSupportMessage("🔄 Transferring you to a human agent. Please hold...");
        setCurrentNode(null);
      } else if (node.action === 'form') {
        addSupportMessage("📝 Please type your response or use the form that will appear.");
        setCurrentNode(null);
      } else if (node.action === 'link') {
        addSupportMessage("🔗 Redirecting you now...");
        setCurrentNode(null);
      } else if (node.children) {
        // Has children, show them
        setCurrentNode(node);
      } else {
        // No children, end of branch
        setCurrentNode(null);
      }
      
      setIsTyping(false);
    }, 800 + Math.random() * 400);
  };

  const handleBackNavigation = () => {
    if (breadcrumbs.length === 0) return;
    
    // Remove last breadcrumb
    const newBreadcrumbs = breadcrumbs.slice(0, -1);
    setBreadcrumbs(newBreadcrumbs);
    
    // Navigate to parent node
    let node: ConversationNode | null = null;
    let tree: any = conversationTree;
    
    for (const crumb of newBreadcrumbs) {
      if (tree[crumb]) {
        node = tree[crumb];
        tree = node.children || {};
      }
    }
    
    setCurrentNode(node);
    
    // Add support message
    if (node?.message) {
      addSupportMessage(node.message);
    } else {
      addSupportMessage("Sure! What else can I help you with?");
    }
  };

  const handleBackToTopics = () => {
    setBreadcrumbs([]);
    setCurrentNode(null);
    addSupportMessage("Sure! What would you like to help with?");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    addUserMessage(inputValue);
    setInputValue('');
    setIsTyping(true);

    // Smart auto-response with AI-like behavior
    setTimeout(() => {
      const lowerInput = inputValue.toLowerCase();
      let response = '';

      // Smart keyword detection
      if (lowerInput.includes('extend') || lowerInput.includes('extra')) {
        response = "I can help you extend your rental. Would you like to add more shifts? Current rate applies. Just let me know how many 6-hour shifts you need!";
      } else if (lowerInput.includes('payment') || lowerInput.includes('pay')) {
        response = "I can assist with payment. Your current balance is ₹12,500. Would you like to:\n\n1. Pay now via card/UPI\n2. Schedule payment\n3. Request extension";
      } else if (lowerInput.includes('issue') || lowerInput.includes('problem') || lowerInput.includes('not working')) {
        response = "I'm sorry to hear there's an issue. I'm notifying our technical team immediately. In the meantime, could you describe what's happening? This helps us respond faster.";
      } else if (lowerInput.includes('invoice') || lowerInput.includes('receipt')) {
        response = "I can send you the invoice right away. Would you like me to:\n\n📧 Email it to you\n📱 Send via WhatsApp\n📥 Download PDF";
      } else if (lowerInput.includes('whatsapp')) {
        response = "I can transfer this conversation to WhatsApp for easier communication. Click here to continue on WhatsApp: [Transfer to WhatsApp →]";
      } else {
        response = "Thanks for your message! Let me look into that for you. A support agent will respond shortly. Is there anything specific I can help you with right now?";
      }

      addSupportMessage(response);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleEndChat = () => {
    setShowEndConfirm(false);
    setShowRating(true);
  };

  const handleRatingSubmit = () => {
    if (rating) {
      addSupportMessage(`Thank you for rating us ${rating} star${rating > 1 ? 's' : ''}! Your feedback helps us improve. 😊`);
      setShowRating(false);
      
      // Close chat after 2 seconds
      setTimeout(() => {
        setIsOpen(false);
        // Reset chat after closing
        setTimeout(() => {
          setMessages([]);
          setBreadcrumbs([]);
          setCurrentNode(null);
          setRating(null);
        }, 500);
      }, 2000);
    }
  };

  const handleTalkToHuman = () => {
    addUserMessage("I'd like to talk to a human agent");
    setIsTyping(true);
    setTimeout(() => {
      addSupportMessage("🔄 Connecting you to an available agent. Someone will be with you shortly!");
      setIsTyping(false);
      setBreadcrumbs([]);
      setCurrentNode(null);
    }, 1000);
  };

  // Get current options to display
  const getCurrentOptions = () => {
    if (currentNode && currentNode.children) {
      return Object.entries(currentNode.children);
    } else if (breadcrumbs.length === 0) {
      return Object.entries(conversationTree);
    }
    return [];
  };

  const options = getCurrentOptions();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="mb-4 w-[90vw] max-w-[420px] h-[85vh] max-h-[600px] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            {/* Header with Logo */}
            <motion.div 
              className="p-4 bg-gradient-to-r from-emerald-600 to-teal-600 flex flex-col gap-2 text-white relative overflow-hidden"
              initial={{ y: -50 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-3">
                  {/* Logo/Icon */}
                  <motion.div 
                    className="w-11 h-11 bg-white rounded-full flex items-center justify-center"
                    animate={{ 
                      boxShadow: [
                        '0 0 10px rgba(255,255,255,0.3)',
                        '0 0 20px rgba(255,255,255,0.5)',
                        '0 0 10px rgba(255,255,255,0.3)'
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Zap className="w-6 h-6 text-emerald-600" />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-lg">Generator Support</h3>
                    <div className="flex items-center gap-1.5 opacity-90">
                      <motion.span 
                        className="w-2 h-2 bg-green-300 rounded-full"
                        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <span className="text-xs font-medium">Online • Avg 2 min</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button 
                    onClick={() => setShowEndConfirm(true)}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors text-xs"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="End chat"
                  >
                    End
                  </motion.button>
                  <motion.button 
                    onClick={() => setIsOpen(false)}
                    className="p-1 hover:bg-white/20 rounded-full transition-colors"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>

              {/* Breadcrumbs */}
              {breadcrumbs.length > 0 && (
                <motion.div 
                  className="flex items-center gap-1 text-xs opacity-90 overflow-x-auto relative z-10"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Home className="w-3 h-3" />
                  {breadcrumbs.map((crumb, index) => {
                    let label = crumb;
                    let tree: any = conversationTree;
                    for (let i = 0; i <= index; i++) {
                      if (tree[breadcrumbs[i]]) {
                        if (i === index) {
                          label = tree[breadcrumbs[i]].label;
                        }
                        tree = tree[breadcrumbs[i]].children || {};
                      }
                    }
                    return (
                      <React.Fragment key={index}>
                        <ChevronRight className="w-3 h-3" />
                        <span className="whitespace-nowrap">{label}</span>
                      </React.Fragment>
                    );
                  })}
                </motion.div>
              )}
            </motion.div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-900">
              {messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, x: msg.sender === 'user' ? 20 : -20, y: 10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <motion.div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-emerald-600 text-white rounded-br-md'
                        : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-md border border-gray-200 dark:border-gray-600'
                    }`}
                    whileHover={{ scale: 1.01 }}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                    <span className={`text-[10px] mt-1 block opacity-70 ${
                      msg.sender === 'user' ? 'text-emerald-100' : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </motion.div>
                </motion.div>
              ))}

              {/* Show Recent Actions (only at top level) */}
              {breadcrumbs.length === 0 && recentActions.length > 0 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-2"
                >
                  <div className="text-center text-xs text-gray-500 dark:text-gray-400">
                    🕐 Recent Actions
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {recentActions.map((action) => {
                      const node = conversationTree[action.id];
                      if (!node) return null;
                      return (
                        <motion.button
                          key={action.id}
                          onClick={() => handleOptionClick(action.id, node)}
                          className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg text-xs text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-all"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {action.icon || node.icon} {action.label}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Dynamic Options */}
              {options.length > 0 && !isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-2"
                >
                  <div className="text-center text-xs text-gray-500 dark:text-gray-400 mb-3">
                    {breadcrumbs.length === 0 ? '💡 Choose a topic' : '👉 Select an option'}
                  </div>
                  <div className={userRole === 'technician' && breadcrumbs.length === 0 ? 'grid grid-cols-2 gap-2' : 'space-y-2'}>
                    {options.map(([key, node]) => {
                      const colorClasses = {
                        emerald: 'border-emerald-200 dark:border-emerald-800 hover:border-emerald-400 dark:hover:border-emerald-600 bg-emerald-50 dark:bg-emerald-900/10',
                        blue: 'border-blue-200 dark:border-blue-800 hover:border-blue-400 dark:hover:border-blue-600 bg-blue-50 dark:bg-blue-900/10',
                        purple: 'border-purple-200 dark:border-purple-800 hover:border-purple-400 dark:hover:border-purple-600 bg-purple-50 dark:bg-purple-900/10',
                        orange: 'border-orange-200 dark:border-orange-800 hover:border-orange-400 dark:hover:border-orange-600 bg-orange-50 dark:bg-orange-900/10',
                        red: 'border-red-200 dark:border-red-800 hover:border-red-400 dark:hover:border-red-600 bg-red-50 dark:bg-red-900/10',
                        green: 'border-green-200 dark:border-green-800 hover:border-green-400 dark:hover:border-green-600 bg-green-50 dark:bg-green-900/10',
                        yellow: 'border-yellow-200 dark:border-yellow-800 hover:border-yellow-400 dark:hover:border-yellow-600 bg-yellow-50 dark:bg-yellow-900/10',
                        gray: 'border-gray-200 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 bg-gray-50 dark:bg-gray-800/50',
                        teal: 'border-teal-200 dark:border-teal-800 hover:border-teal-400 dark:hover:border-teal-600 bg-teal-50 dark:bg-teal-900/10'
                      };

                      const colorClass = colorClasses[node.color as keyof typeof colorClasses] || colorClasses.gray;

                      if (userRole === 'technician' && breadcrumbs.length === 0) {
                        // Grid layout for technician quick actions
                        return (
                          <motion.button
                            key={key}
                            onClick={() => handleOptionClick(key, node)}
                            className={`p-3 rounded-xl border-2 ${colorClass} transition-all text-left flex flex-col gap-2 min-h-[80px]`}
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <span className="text-2xl">{node.icon}</span>
                            <span className="text-xs text-gray-700 dark:text-gray-300 leading-tight">
                              {node.label}
                            </span>
                          </motion.button>
                        );
                      } else {
                        // List layout for managers and nested options
                        return (
                          <motion.button
                            key={key}
                            onClick={() => handleOptionClick(key, node)}
                            className={`w-full p-3 rounded-xl border-2 ${colorClass} transition-all text-left flex items-center gap-3`}
                            whileHover={{ scale: 1.02, x: 4 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <span className="text-xl">{node.icon}</span>
                            <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                              {node.label}
                            </span>
                            {node.children && (
                              <ChevronRight className="w-4 h-4 text-gray-400" />
                            )}
                          </motion.button>
                        );
                      }
                    })}
                  </div>
                </motion.div>
              )}

              {/* Navigation Buttons */}
              {!isTyping && messages.length > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-wrap gap-2 justify-center pt-2"
                >
                  {breadcrumbs.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleBackNavigation}
                      className="gap-2 text-xs"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      Back
                    </Button>
                  )}
                  {breadcrumbs.length > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleBackToTopics}
                      className="gap-2 text-xs"
                    >
                      <Home className="w-3 h-3" />
                      Main Menu
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleTalkToHuman}
                    className="gap-2 text-xs text-emerald-600 dark:text-emerald-400"
                  >
                    <UserCircle className="w-3 h-3" />
                    Talk to Human
                  </Button>
                </motion.div>
              )}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div 
                  className="flex justify-start"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="bg-white dark:bg-gray-700 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-gray-200 dark:border-gray-600">
                    <div className="flex gap-1">
                      <motion.span 
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.span 
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      />
                      <motion.span 
                        className="w-2 h-2 bg-gray-400 rounded-full"
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Rating UI */}
              {showRating && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white dark:bg-gray-700 rounded-xl p-4 border-2 border-emerald-200 dark:border-emerald-800"
                >
                  <h4 className="text-sm text-gray-900 dark:text-white mb-2 text-center">
                    How was your experience?
                  </h4>
                  <div className="flex justify-center gap-2 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <motion.button
                        key={star}
                        onClick={() => setRating(star)}
                        className={`p-2 rounded-full ${
                          rating && star <= rating
                            ? 'text-yellow-500'
                            : 'text-gray-300 dark:text-gray-600'
                        }`}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Star className="w-6 h-6" fill={rating && star <= rating ? 'currentColor' : 'none'} />
                      </motion.button>
                    ))}
                  </div>
                  <Button
                    onClick={handleRatingSubmit}
                    disabled={!rating}
                    className="w-full"
                    size="sm"
                  >
                    Submit Rating
                  </Button>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <motion.form 
              onSubmit={handleSubmit} 
              className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700"
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              <div className="flex gap-2">
                {/* Voice Message Button (for technicians) */}
                {userRole === 'technician' && (
                  <motion.button
                    type="button"
                    className="w-11 h-11 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl flex items-center justify-center transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    title="Voice message"
                    onClick={() => addSupportMessage("Voice message feature coming soon! 🎤")}
                  >
                    <Mic className="w-5 h-5" />
                  </motion.button>
                )}
                
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={userRole === 'technician' ? "Type or use quick actions..." : "Type your message..."}
                  className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-900 border-transparent focus:border-emerald-500 focus:bg-white dark:focus:bg-gray-900 border-2 rounded-xl text-sm outline-none transition-all dark:text-white"
                />
                <motion.button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="w-11 h-11 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] text-gray-400 dark:text-gray-500">
                <span>🔒 Secure & Encrypted</span>
                <span>Powered by Generator Support AI</span>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* End Chat Confirmation Modal */}
      <AnimatePresence>
        {showEndConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowEndConfirm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg text-gray-900 dark:text-white mb-2">End this chat?</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                We'd love to hear your feedback before you go!
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowEndConfirm(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleEndChat}
                  className="flex-1"
                >
                  End Chat
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button with Notification Badge */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 relative ${
          isOpen 
            ? 'bg-gray-800 dark:bg-gray-700 text-white' 
            : 'bg-gradient-to-br from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500'
        }`}
        aria-label="Toggle chat"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={!isOpen ? {
          boxShadow: [
            '0 10px 30px rgba(16, 185, 129, 0.3)',
            '0 10px 40px rgba(16, 185, 129, 0.5)',
            '0 10px 30px rgba(16, 185, 129, 0.3)'
          ]
        } : {}}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {/* Notification Badge */}
        {!isOpen && currentBooking?.requiresExtension && (
          <motion.span
            className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full text-[10px] flex items-center justify-center border-2 border-white dark:border-gray-900"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
          >
            1
          </motion.span>
        )}
        
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-7 h-7" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ duration: 0.3 }}
            >
              <MessageCircle className="w-8 h-8" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}