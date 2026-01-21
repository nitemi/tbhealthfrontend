export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#26A181',
                lightpowder: '#F0F4FF', // Light blueish tint
                secondary: '#E2E8F0',  // Slate 200
                servicecolor: '#FFFFFF', // White for cards
                bcolor: '#CBD5E1',     // Slate 300 for borders
                brandGreen: '#1EB185', // Teal/Green from design
                brandYellow: '#FDB022', // Yellow/Orange from design
            },
            keyframes: {
                oscillate: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                bounceOnce: {
                    '0%, 100%': { transform: 'translateY(-5%)', animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)' },
                    '50%': { transform: 'translateY(0)', animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)' },
                }
            },
            animation: {
                oscillate: 'oscillate 3s ease-in-out infinite',
                bounceOnce: 'bounceOnce 1s ease-in-out 1',
            }
        },
    },
    plugins: [],
}
