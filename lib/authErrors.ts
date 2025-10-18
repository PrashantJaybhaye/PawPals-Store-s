export function getAuthErrorMessage(error: any): string {
  const errorCode = error?.code || '';
  
  const errorMessages: Record<string, string> = {
    // Login errors
    'auth/invalid-credential': 'Invalid email or password. Please check your credentials and try again.',
    'auth/user-not-found': 'No account found with this email address.',
    'auth/wrong-password': 'Incorrect password. Please try again.',
    'auth/invalid-email': 'Please enter a valid email address.',
    'auth/user-disabled': 'This account has been disabled. Please contact support.',
    'auth/too-many-requests': 'Too many failed login attempts. Please try again later.',
    
    // Signup errors
    'auth/email-already-in-use': 'An account with this email already exists. Please login instead.',
    'auth/weak-password': 'Password is too weak. Please use at least 6 characters.',
    'auth/operation-not-allowed': 'Email/password accounts are not enabled. Please contact support.',
    
    // Network errors
    'auth/network-request-failed': 'Network error. Please check your internet connection and try again.',
    'auth/timeout': 'Request timed out. Please try again.',
    
    // General errors
    'auth/internal-error': 'An unexpected error occurred. Please try again.',
    'auth/invalid-api-key': 'Configuration error. Please contact support.',
    'auth/app-deleted': 'Configuration error. Please contact support.',
  };
  
  return errorMessages[errorCode] || error?.message || 'An unexpected error occurred. Please try again.';
}
