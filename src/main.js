import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#defsite')

if (import.meta.env.PROD) {
	console.clear()
	console.log(
		'\n %c \u26a1defsite %c https://www.futiwolf.com %c BY%c LF112  \n\n',
		'color: #ffffff; background: rgb(0, 145, 228); padding:5px 0;',
		'background:rgba(197, 197, 197, 0.89); padding:5px 0;',
		'color: #ffffff; background: rgba(49, 49, 49, 0.85); padding:5px 0;',
		'color: rgb(0, 145, 228); background: rgba(49, 49, 49, 0.85); padding:5px 0;'
	)
}
