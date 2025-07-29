module.exports = {
    content: [
        './components/**/*.{vue,js,ts}',
        './layouts/**/*.vue',
        './pages/**/*.vue',
        './App.vue',
        './plugins/**/*.{js,ts}'
    ],
    theme: {
        extend: {
            fontFamily: {
                script: ['Dancing Script', 'cursive'],
                body: ['Lato', 'sans-serif'],
                heading: ['Merriweather', 'serif']
            },
            colors: {
                'header-bg': '#e2c6bb',
            },
        }
    }
}