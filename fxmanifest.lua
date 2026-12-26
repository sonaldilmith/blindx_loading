fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'blindx_loading'
author 'BLIND X'
description 'BLIND X Loading Screen - Modern & Fully Customizable FiveM Loading Screen'
version '1.0.0'

loadscreen 'html/index.html'
loadscreen_cursor 'yes'

server_script 'server.lua'

files {
    'html/index.html',
    'html/config.js',
    'html/css/style.css',
    'html/js/app.js',
    'html/assets/video/*.webm',
    'html/assets/music/*.mp3',
    'html/assets/img/*',
    'html/assets/**/*'
}

escrow_ignore {
    'html/config.js'
}
