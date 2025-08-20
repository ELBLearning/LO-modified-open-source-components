/*
 Equation Editor Plugin for CKEditor v4
 Version 2.1

 This plugin allows equations to be created and edited from within CKEditor.
 For more information goto: http://www.codecogs.com/latex/integration/ckeditor_v4/install.php

 Copyright CodeCogs 2006-2013
 Written by Will Bateman.

 MODIFIED BY LECTORA ONLINE
 This file has been modified from the original CodeCogs Equation Editor plugin.
 Modifications include host URL changes, language integration with Lectora Online's
 localization system, and integration with Lectora Online's UI framework.
 
 Key modifications:
 - Changed host from 'trivantis.codecogs.com' to 'latex.codecogs.com' (LO-8446)
 - Integrated with theLang.getLocale() for dynamic language selection
 - Customized for Lectora Online's CKEditor configuration
 
 Original source: http://www.codecogs.com/latex/integration/ckeditor_v4/
 License: Compatible with CKEditor's LGPL v2.1 license
 Modified: Multiple dates - see git history for detailed change log
 
 This modified version maintains compatibility with the original plugin's license terms.
*/
CKEDITOR.plugins.add( 'eqneditor', {
	availableLangs:{en:1,de:1,es:1,fr:1,"pt-br":1,sv:1,"zh-cn":1},
	lang : (function() {
		var locale = theLang.getLocale();
		return (locale == 'pt' ? 'pt-br' : locale == 'zh' ? 'zh-cn' : locale);
	}()),
	requires: [ 'dialog' ],
	icons: "eqneditor",

	init : function(editor)
	{
	  host='latex.codecogs.com'; // was 'trivantis.codecogs.com' - see LO-8446
	  var http=('https:' == document.location.protocol ? 'https://' : 'http://');

		// First make sure we have loaded the necessary scripts
  	CKEDITOR.scriptLoader.load( [
		http+host+'/js/eq_config.js',
		http+host+'/js/eq_editor-lite-19.js',
		]);

		// Load Additional CSS
		var fileref=document.createElement("link");
		fileref.setAttribute("rel", "stylesheet");
		fileref.setAttribute("type", "text/css");
		fileref.setAttribute("href", http+host+'/eqneditor/css/equation-embed.css');
		document.getElementsByTagName("head")[0].appendChild(fileref);

		var pluginCmd='eqneditorDialog';

		// Add the link and unlink buttons.
		editor.addCommand(pluginCmd, new CKEDITOR.dialogCommand(pluginCmd,
			{
				allowedContent: 'img[src,alt]',
				requiredContent: 'img[src,alt]'
			})
		);

		CKEDITOR.dialog.add(pluginCmd, this.path+"dialogs/eqneditor.js");

		editor.ui.addButton( 'EqnEditor', {
			label : editor.lang.eqneditor.toolbar,
			command : pluginCmd,
			icon: this.path + 'icons/eqneditor.png',
			toolbar: 'insert'
		});

		// add context-menu entry
		if (editor.contextMenu)
		{
			editor.addMenuGroup(editor.lang.eqneditor.menu);
			editor.addMenuItem( 'eqneditor', {
				label : editor.lang.eqneditor.edit,
				icon : this.path + 'icons/eqneditor.png',
				command : pluginCmd,
				group : editor.lang.eqneditor.menu
			});

			// if the selected item is image of class 'mathImg',
			// we shold be interested in it
			editor.contextMenu.addListener( function(element) {
				var res={};
				if (element.getAscendant('img', true))
				{
					var sName = element.getAttribute('src').match( /(gif|svg)\.latex\?(.*)/ );
					if(sName!=null)
					{
						res['eqneditor'] = CKEDITOR.TRISTATE_OFF;
						return res;
					}
				}
			});

		}

		editor.on( 'doubleclick', function(evt)
		{
			var element = evt.data.element;
			if (element && element.is('img'))
			{
				var sName = element.getAttribute('src').match( /(gif|svg)\.latex\?(.*)/ );
				if(sName!=null)
				{
					evt.data.dialog = pluginCmd;
					evt.cancelBubble = true;
					evt.returnValue = false;
					evt.stop();
				}
			}
		}, null, null, 1);

	}
});



