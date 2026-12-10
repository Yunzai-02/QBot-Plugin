import renderHelp from 'help-html'
import { Config, common, Plugin_Path, Plugin_Name, Version } from '#components'
import { Buttons } from '#model'

const HELP_CONFIG = {
	title: 'QBot 帮助',
	columns: 3,
	theme: {
		menu: 'QBOT OPEN PLATFORM',
		mode: 'light',
		bgImage: './resources/help/theme/default/main.jpg',
		font: './resources/font/font.woff',
		bgColor: '#fdf5f8',
		color: '#3a2630',
		desc: '#7a616d',
		accent: '#d94f70',
		muted: '#8c727e',
		panel: 'rgba(255, 250, 252, 0.8)',
		blur: 14,
		panelBorder: 'rgba(255, 255, 255, 0.82)',
		panelShadow: '0 20px 50px -22px rgba(152, 52, 84, 0.24)',
		row1: 'rgba(255, 255, 255, 0.92)',
		row2: 'rgba(255, 255, 255, 0.92)',
		footBorder: 'rgba(217, 79, 112, 0.16)',
		styles: {
			title: { color: '#422330' },
			group: { color: '#422330' }
		}
	}
}

const HELP_LIST = [
	{
		name: '登录类',
		desc: '开放平台账号接入',
		list: [{ name: '#QBot登录', desc: '登录开放平台' }]
	},
	{
		name: '功能类',
		desc: '列表、通知、订阅与配置管理',
		list: [
			{ name: '#QBot列表', desc: '开放平台列表' },
			{ name: '#QBot通知', desc: '开放平台通知' },
			{ name: '#QBot订阅', desc: '开放平台事件订阅' },
			{ name: '#QBot数据 [天数]', desc: '开放平台数据统计，可选天数' },
			{
				name: '#QBot[消息]模板[列表]',
				desc: '开放平台消息模板，方括号内容可选'
			},
			{ name: '#QBot更新ip [IP]', desc: '更新开放平台白名单 IP' }
		]
	},
	{
		name: '统计类',
		desc: '活跃用户与群聊概览',
		list: [{ name: '#QBot[用户|群聊]统计', desc: '机器人用户和群聊统计，方括号内容可选' }]
	},
	{
		name: '插件管理',
		desc: '帮助、版本与更新维护',
		list: [
			{ name: '#QBot帮助', desc: '显示本帮助菜单' },
			{ name: '#QBot[插件]版本', desc: '查看插件版本和更新记录，方括号内容可选' },
			{ name: '#QBot[插件][强制]更新[日志]', desc: '更新插件，方括号内容可选' }
		]
	}
]

export class help extends plugin {
	constructor() {
		super({
			name: '[help.js]QBot帮助',
			dsc: 'QQ开放平台',
			event: 'message',
			priority: Config.admin.priority,
			rule: [
				{
					reg: `^#?${Config.admin.reg}帮助$`,
					fnc: 'help'
				}
			]
		})
	}

	async help(e) {
		const left = [Version.name, Version.yunzai].filter(Boolean).join(' ')
		const right = [Plugin_Name, Version.ver].filter(Boolean).join(' ')
		const defaultFooter = `Created By ${left} & ${right} & @02`
		const theme = {
			...HELP_CONFIG.theme,
			footer: defaultFooter
		}
		const html = renderHelp({
			title: HELP_CONFIG.title,
			columns: HELP_CONFIG.columns,
			baseDir: Plugin_Path,
			theme,
			list: HELP_LIST.filter((group) => !(group?.auth === 'master' && !e.isMaster))
		})

		const img = await common.render('help/generated', { html }, { e, scale: 1 })
		e.reply([img, new Buttons().QBot()])
	}
}
