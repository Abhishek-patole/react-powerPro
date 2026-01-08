// Nested conversation tree structure for chatbot flows

export interface ConversationNode {
  id: string;
  label: string;
  icon?: string;
  color?: string;
  message?: string;
  children?: Record<string, ConversationNode>;
  action?: 'form' | 'confirmation' | 'link' | 'escalate' | 'complete';
  actionData?: any;
}

export interface ConversationTree {
  [key: string]: ConversationNode;
}

// Manager conversation tree
export const managerConversationTree: ConversationTree = {
  'booking': {
    id: 'booking',
    label: 'Booking Queries',
    icon: '🗓',
    color: 'emerald',
    message: 'How can I help you with bookings?',
    children: {
      'create': {
        id: 'create',
        label: 'Create a new booking',
        icon: '📅',
        color: 'emerald',
        message: 'I can help you create a new generator booking. Would you like to:',
        children: {
          'single': {
            id: 'single',
            label: 'Single generator booking',
            icon: '⚡',
            color: 'blue',
            message: 'Great! Let me redirect you to the booking page where you can configure your generator.',
            action: 'link',
            actionData: { page: 'bulk-booking' }
          },
          'bulk': {
            id: 'bulk',
            label: 'Multiple generators/dates',
            icon: '⚡⚡',
            color: 'purple',
            message: 'Perfect! The bulk booking system lets you add multiple generators across different dates. Redirecting you now...',
            action: 'link',
            actionData: { page: 'bulk-booking' }
          },
          'consultation': {
            id: 'consultation',
            label: 'Need help choosing',
            icon: '💬',
            color: 'orange',
            message: 'I can connect you with our booking specialist who will help you choose the right configuration. Would you like me to:',
            children: {
              'whatsapp': {
                id: 'whatsapp',
                label: 'Chat on WhatsApp',
                icon: '📱',
                color: 'green',
                message: 'Great! Click here to continue on WhatsApp: [Open WhatsApp →]',
                action: 'complete'
              },
              'agent': {
                id: 'agent',
                label: 'Talk to agent now',
                icon: '👤',
                color: 'blue',
                message: 'Connecting you to an available agent...',
                action: 'escalate'
              }
            }
          }
        }
      },
      'modify': {
        id: 'modify',
        label: 'Modify existing booking',
        icon: '📝',
        color: 'blue',
        message: 'What would you like to modify?',
        children: {
          'date': {
            id: 'date',
            label: 'Change booking date/time',
            icon: '🕒',
            color: 'purple',
            message: 'I can help you change your booking dates. Please provide your Booking ID and preferred new dates.',
            action: 'form',
            actionData: { 
              fields: ['bookingId', 'newDate', 'newTime'],
              type: 'date-change'
            }
          },
          'capacity': {
            id: 'capacity',
            label: 'Change generator capacity',
            icon: '🚧',
            color: 'orange',
            message: 'Would you like to upgrade or downgrade your generator size?',
            children: {
              'upgrade': {
                id: 'upgrade',
                label: 'Upgrade to larger',
                icon: '⬆️',
                color: 'green',
                message: 'I\'ll help you upgrade. Please share your Booking ID and desired size (25kVA, 62kVA, 82kVA, 125kVA, 180kVA, 250kVA).',
                action: 'form',
                actionData: { type: 'capacity-upgrade' }
              },
              'downgrade': {
                id: 'downgrade',
                label: 'Downgrade to smaller',
                icon: '⬇️',
                color: 'blue',
                message: 'I can help you downgrade. Please share your Booking ID and desired size.',
                action: 'form',
                actionData: { type: 'capacity-downgrade' }
              }
            }
          },
          'location': {
            id: 'location',
            label: 'Change site location',
            icon: '🏢',
            color: 'red',
            message: 'Please provide your Booking ID and new site address.',
            action: 'form',
            actionData: { 
              fields: ['bookingId', 'newLocation', 'contactPerson'],
              type: 'location-change'
            }
          },
          'customer': {
            id: 'customer',
            label: 'Change customer details',
            icon: '👤',
            color: 'teal',
            message: 'I can update customer information. What needs to be changed?',
            children: {
              'contact': {
                id: 'contact',
                label: 'Contact number',
                icon: '📞',
                color: 'blue',
                message: 'Please provide your Booking ID and new contact number.',
                action: 'form'
              },
              'email': {
                id: 'email',
                label: 'Email address',
                icon: '📧',
                color: 'purple',
                message: 'Please provide your Booking ID and new email address.',
                action: 'form'
              },
              'billing': {
                id: 'billing',
                label: 'Billing details',
                icon: '💼',
                color: 'green',
                message: 'Please provide your Booking ID. What billing information needs updating?',
                action: 'form'
              }
            }
          }
        }
      },
      'cancel': {
        id: 'cancel',
        label: 'Cancel a booking',
        icon: '❌',
        color: 'red',
        message: 'I\'m sorry you need to cancel. May I know the reason?',
        children: {
          'job-canceled': {
            id: 'job-canceled',
            label: 'Job canceled',
            icon: '💼',
            color: 'gray',
            message: 'I understand. Please provide your Booking ID. Note: Cancellation charges may apply based on notice period.',
            action: 'form',
            actionData: { type: 'cancellation', reason: 'job-canceled' }
          },
          'dates-changed': {
            id: 'dates-changed',
            label: 'Dates changed',
            icon: '📅',
            color: 'blue',
            message: 'Would you prefer to modify your booking dates instead of canceling? It might save you the cancellation fee.',
            children: {
              'yes-modify': {
                id: 'yes-modify',
                label: 'Yes, modify instead',
                icon: '✅',
                color: 'green',
                message: 'Smart choice! Redirecting you to modify booking...',
                action: 'link',
                actionData: { redirect: 'modify.date' }
              },
              'no-cancel': {
                id: 'no-cancel',
                label: 'No, cancel it',
                icon: '❌',
                color: 'red',
                message: 'Understood. Please provide your Booking ID to proceed with cancellation.',
                action: 'form',
                actionData: { type: 'cancellation', reason: 'dates-changed' }
              }
            }
          },
          'emergency': {
            id: 'emergency',
            label: 'Emergency cancellation',
            icon: '❗',
            color: 'red',
            message: 'This is urgent. Please provide your Booking ID and I\'ll process this immediately.',
            action: 'form',
            actionData: { type: 'cancellation', reason: 'emergency', priority: 'high' }
          },
          'better-price': {
            id: 'better-price',
            label: 'Found better price',
            icon: '🧾',
            color: 'orange',
            message: 'We value your business! Let me connect you with our sales team who might be able to match or beat that price.',
            action: 'escalate',
            actionData: { department: 'sales', priority: 'retention' }
          }
        }
      },
      'status': {
        id: 'status',
        label: 'Check booking status',
        icon: '🔍',
        color: 'purple',
        message: 'I can help you check your booking status. Please provide your Booking ID or registered email.',
        action: 'form',
        actionData: { 
          fields: ['bookingIdOrEmail'],
          type: 'status-check'
        }
      }
    }
  },
  'payment': {
    id: 'payment',
    label: 'Payment Queries',
    icon: '💳',
    color: 'blue',
    message: 'How can I assist with payments?',
    children: {
      'make-payment': {
        id: 'make-payment',
        label: 'Make a payment',
        icon: '💰',
        color: 'green',
        message: 'Choose your preferred payment method:',
        children: {
          'online': {
            id: 'online',
            label: 'Pay online (Card/UPI)',
            icon: '💳',
            color: 'blue',
            message: 'Please provide your Booking ID to generate a payment link.',
            action: 'form',
            actionData: { type: 'payment-online' }
          },
          'bank-transfer': {
            id: 'bank-transfer',
            label: 'Bank transfer details',
            icon: '🏦',
            color: 'purple',
            message: 'Here are our bank details:\n\nAccount Name: [Company Name]\nAccount Number: XXXX XXXX XXXX\nIFSC Code: XXXXXX\nBank: [Bank Name]\n\nPlease use your Booking ID as reference.',
            action: 'complete'
          },
          'cash': {
            id: 'cash',
            label: 'Cash payment',
            icon: '💵',
            color: 'green',
            message: 'Cash payment can be made to our delivery personnel. Please confirm your Booking ID.',
            action: 'form'
          }
        }
      },
      'check-status': {
        id: 'check-status',
        label: 'Check payment status',
        icon: '📊',
        color: 'purple',
        message: 'Please provide your Booking ID or Transaction ID to check payment status.',
        action: 'form',
        actionData: { type: 'payment-status' }
      },
      'extension': {
        id: 'extension',
        label: 'Request payment extension',
        icon: '🧾',
        color: 'orange',
        message: 'I understand you need more time. How many days extension do you need?',
        children: {
          '7-days': {
            id: '7-days',
            label: '7 days',
            icon: '📅',
            color: 'blue',
            message: 'A 7-day extension can be approved automatically. Please provide your Booking ID.',
            action: 'form',
            actionData: { type: 'payment-extension', days: 7 }
          },
          '15-days': {
            id: '15-days',
            label: '15 days',
            icon: '📅',
            color: 'purple',
            message: 'For 15-day extension, I need to connect you with our accounts team.',
            action: 'escalate',
            actionData: { department: 'accounts' }
          },
          '30-days': {
            id: '30-days',
            label: '30+ days',
            icon: '📅',
            color: 'red',
            message: 'For extended payment terms, let me connect you with our finance manager.',
            action: 'escalate',
            actionData: { department: 'finance' }
          }
        }
      },
      'receipt': {
        id: 'receipt',
        label: 'Download receipt',
        icon: '📄',
        color: 'green',
        message: 'How would you like to receive your receipt?',
        children: {
          'email': {
            id: 'email',
            label: 'Email to me',
            icon: '📧',
            color: 'blue',
            message: 'Please provide your Booking ID and email address.',
            action: 'form',
            actionData: { type: 'receipt-email' }
          },
          'download': {
            id: 'download',
            label: 'Download PDF now',
            icon: '📥',
            color: 'green',
            message: 'Please provide your Booking ID to generate the PDF.',
            action: 'form',
            actionData: { type: 'receipt-download' }
          },
          'whatsapp': {
            id: 'whatsapp',
            label: 'Send via WhatsApp',
            icon: '📱',
            color: 'green',
            message: 'Please provide your Booking ID and WhatsApp number.',
            action: 'form',
            actionData: { type: 'receipt-whatsapp' }
          }
        }
      }
    }
  },
  'reports': {
    id: 'reports',
    label: 'Reports & Usage',
    icon: '📊',
    color: 'purple',
    message: 'What type of report do you need?',
    children: {
      'usage': {
        id: 'usage',
        label: 'Usage statistics',
        icon: '📈',
        color: 'blue',
        message: 'Select the time period for your usage report:',
        children: {
          'last-month': {
            id: 'last-month',
            label: 'Last 30 days',
            icon: '📅',
            color: 'blue',
            message: 'Generating usage report for last 30 days...',
            action: 'form',
            actionData: { type: 'report-usage', period: '30days' }
          },
          'last-quarter': {
            id: 'last-quarter',
            label: 'Last quarter',
            icon: '📅',
            color: 'purple',
            message: 'Generating quarterly usage report...',
            action: 'form',
            actionData: { type: 'report-usage', period: 'quarter' }
          },
          'custom': {
            id: 'custom',
            label: 'Custom date range',
            icon: '🗓',
            color: 'green',
            message: 'Please specify the start and end dates for your report.',
            action: 'form',
            actionData: { type: 'report-usage', period: 'custom' }
          }
        }
      },
      'shift-history': {
        id: 'shift-history',
        label: 'Shift history',
        icon: '⏱️',
        color: 'orange',
        message: 'I can generate a detailed shift history report. This will include all shift timings, extensions, and costs.',
        action: 'form',
        actionData: { type: 'report-shifts' }
      },
      'cost-analysis': {
        id: 'cost-analysis',
        label: 'Cost analysis',
        icon: '💰',
        color: 'green',
        message: 'Cost analysis helps you understand spending patterns. Select analysis type:',
        children: {
          'by-site': {
            id: 'by-site',
            label: 'Cost by site',
            icon: '🏢',
            color: 'blue',
            message: 'Generating cost breakdown by site location...',
            action: 'form',
            actionData: { type: 'report-cost', breakdown: 'site' }
          },
          'by-generator': {
            id: 'by-generator',
            label: 'Cost by generator type',
            icon: '⚡',
            color: 'purple',
            message: 'Generating cost breakdown by generator capacity...',
            action: 'form',
            actionData: { type: 'report-cost', breakdown: 'generator' }
          },
          'by-month': {
            id: 'by-month',
            label: 'Monthly trends',
            icon: '📈',
            color: 'green',
            message: 'Generating monthly cost trends...',
            action: 'form',
            actionData: { type: 'report-cost', breakdown: 'monthly' }
          }
        }
      },
      'performance': {
        id: 'performance',
        label: 'Performance metrics',
        icon: '⚡',
        color: 'red',
        message: 'Performance metrics include uptime, efficiency, and issue logs. Generating report...',
        action: 'form',
        actionData: { type: 'report-performance' }
      }
    }
  },
  'invoices': {
    id: 'invoices',
    label: 'Invoices',
    icon: '🧾',
    color: 'orange',
    message: 'How can I help with invoices?',
    children: {
      'download': {
        id: 'download',
        label: 'Download invoice',
        icon: '📥',
        color: 'blue',
        message: 'Please provide your Booking ID or Invoice Number.',
        action: 'form',
        actionData: { type: 'invoice-download' }
      },
      'email': {
        id: 'email',
        label: 'Email invoice',
        icon: '📧',
        color: 'purple',
        message: 'Please provide your Invoice Number and email address.',
        action: 'form',
        actionData: { type: 'invoice-email' }
      },
      'details': {
        id: 'details',
        label: 'View invoice details',
        icon: '🔍',
        color: 'green',
        message: 'I can show you detailed invoice breakdown. Please provide your Invoice Number.',
        action: 'form',
        actionData: { type: 'invoice-details' }
      },
      'breakdown': {
        id: 'breakdown',
        label: 'Payment breakdown',
        icon: '💵',
        color: 'orange',
        message: 'I\'ll show you a detailed cost breakdown including base rent, transport, fuel, and taxes.',
        action: 'form',
        actionData: { type: 'invoice-breakdown' }
      }
    }
  }
};

// Technician quick actions (flat structure for speed)
export const technicianQuickActions: ConversationTree = {
  'shift-completed': {
    id: 'shift-completed',
    label: 'Shift Completed ✅',
    icon: '✅',
    color: 'emerald',
    message: 'Great! Shift completion recorded. Please ensure the generator is secured. A team member will reach you shortly for pickup.',
    action: 'complete'
  },
  'extra-shift': {
    id: 'extra-shift',
    label: 'Need Extra Shift ⏱️',
    icon: '⏱️',
    color: 'orange',
    message: 'I can help you extend your shift. How many additional 6-hour shifts do you need?',
    children: {
      '1-shift': {
        id: '1-shift',
        label: '1 additional shift',
        icon: '1️⃣',
        color: 'blue',
        message: 'Processing 1 additional shift (6 hours). Extension cost will be added to your invoice.',
        action: 'form',
        actionData: { type: 'shift-extension', shifts: 1 }
      },
      '2-shifts': {
        id: '2-shifts',
        label: '2 additional shifts',
        icon: '2️⃣',
        color: 'purple',
        message: 'Processing 2 additional shifts (12 hours). Extension cost will be added to your invoice.',
        action: 'form',
        actionData: { type: 'shift-extension', shifts: 2 }
      },
      'custom': {
        id: 'custom',
        label: 'Custom duration',
        icon: '⏰',
        color: 'orange',
        message: 'Please specify how many shifts you need.',
        action: 'form',
        actionData: { type: 'shift-extension', shifts: 'custom' }
      }
    }
  },
  'generator-issue': {
    id: 'generator-issue',
    label: 'Generator Issue 🛠️',
    icon: '🛠️',
    color: 'red',
    message: 'Sorry to hear that! Please describe the issue:',
    children: {
      'not-starting': {
        id: 'not-starting',
        label: 'Not starting',
        icon: '❌',
        color: 'red',
        message: 'URGENT: Generator not starting. Our technician will be dispatched immediately. Have you checked:\n• Fuel level\n• Battery connection\n• Emergency stop button',
        action: 'escalate',
        actionData: { type: 'emergency', issue: 'not-starting' }
      },
      'power-fluctuation': {
        id: 'power-fluctuation',
        label: 'Power fluctuation',
        icon: '⚡',
        color: 'orange',
        message: 'Power fluctuation can be serious. Technician being notified. Please:\n• Note the voltage reading\n• Disconnect sensitive equipment\n• Take a photo if possible',
        action: 'escalate',
        actionData: { type: 'urgent', issue: 'power-fluctuation' }
      },
      'fuel-issue': {
        id: 'fuel-issue',
        label: 'Fuel issue',
        icon: '⛽',
        color: 'yellow',
        message: 'Fuel issue noted. Is it:\n• Running low on fuel?\n• Fuel leak?\n• Fuel quality problem?',
        children: {
          'low-fuel': {
            id: 'low-fuel',
            label: 'Running low',
            icon: '📉',
            color: 'yellow',
            message: 'Fuel refill scheduled. Our team will reach you within 1 hour.',
            action: 'form',
            actionData: { type: 'fuel-refill' }
          },
          'fuel-leak': {
            id: 'fuel-leak',
            label: 'Fuel leak',
            icon: '💧',
            color: 'red',
            message: 'SAFETY ALERT: Fuel leak detected. STOP the generator immediately. Emergency team dispatched.',
            action: 'escalate',
            actionData: { type: 'emergency', issue: 'fuel-leak' }
          },
          'fuel-quality': {
            id: 'fuel-quality',
            label: 'Quality problem',
            icon: '⚠️',
            color: 'orange',
            message: 'Fuel quality issue. Please describe symptoms. Technician will call you shortly.',
            action: 'form',
            actionData: { type: 'fuel-quality' }
          }
        }
      },
      'other': {
        id: 'other',
        label: 'Other issue',
        icon: '❓',
        color: 'gray',
        message: 'Please describe the issue in detail. Photo/video would help. Technician will contact you.',
        action: 'form',
        actionData: { type: 'other-issue' }
      }
    }
  },
  'standby-required': {
    id: 'standby-required',
    label: 'Standby Required 🔄',
    icon: '🔄',
    color: 'blue',
    message: 'Understood. I\'m dispatching a standby generator. What size do you need?',
    children: {
      '25kva': {
        id: '25kva',
        label: '25 kVA',
        icon: '⚡',
        color: 'blue',
        message: '25 kVA standby generator dispatched. ETA: 45 minutes.',
        action: 'form',
        actionData: { type: 'standby', size: '25kva' }
      },
      '62kva': {
        id: '62kva',
        label: '62 kVA',
        icon: '⚡',
        color: 'purple',
        message: '62 kVA standby generator dispatched. ETA: 45 minutes.',
        action: 'form',
        actionData: { type: 'standby', size: '62kva' }
      },
      '82kva': {
        id: '82kva',
        label: '82 kVA',
        icon: '⚡',
        color: 'orange',
        message: '82 kVA standby generator dispatched. ETA: 45 minutes.',
        action: 'form',
        actionData: { type: 'standby', size: '82kva' }
      },
      'same-size': {
        id: 'same-size',
        label: 'Same as current',
        icon: '🔄',
        color: 'green',
        message: 'Standby generator (same capacity) dispatched. ETA: 45 minutes.',
        action: 'form',
        actionData: { type: 'standby', size: 'same' }
      }
    }
  }
};
