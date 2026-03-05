/**
 * Form Validation Utilities
 */

const Validation = {
    isEmail: (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    isCardNumber: (num) => {
        // Remove spaces and check for 16 digits
        const clean = num.replace(/\s/g, '');
        return /^\d{16}$/.test(clean);
    },

    isExpiry: (str) => {
        // MM/YY format
        return /^(0[1-9]|1[0-2])\/\d{2}$/.test(str);
    },

    isCVV: (num) => {
        return /^\d{3,4}$/.test(num);
    },

    isNotEmpty: (val) => {
        return val.trim().length > 0;
    },

    formatCardNumber: (val) => {
        const clean = val.replace(/\D/g, '').substring(0, 16);
        const parts = clean.match(/.{1,4}/g) || [];
        return parts.join(' ');
    },

    formatExpiry: (val) => {
        const clean = val.replace(/\D/g, '').substring(0, 4);
        if (clean.length > 2) {
            return clean.substring(0, 2) + '/' + clean.substring(2);
        }
        return clean;
    }
};
