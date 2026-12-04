import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import Feedback from './Feedback.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('PageFeedback', Feedback)
  },
}
