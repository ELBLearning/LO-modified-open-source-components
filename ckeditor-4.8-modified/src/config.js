/**
 * @license Copyright (c) 2003-2016, CKSource - Frederico Knabben. All rights reserved.
 * For licensing, see LICENSE.md or http://ckeditor.com/license
 * 
 * MODIFIED BY LECTORA ONLINE
 * This file has been modified from the original CKEditor 4.8 distribution.
 * Modifications include custom toolbar configuration, plugin integration,
 * language settings, and UI customizations for Lectora Online.
 * 
 * Original source: https://ckeditor.com/
 * License: LGPL v2.1 (https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html)
 * Modified: Multiple dates - see git history for detailed change log
 * 
 * This modified version is distributed under the same LGPL v2.1 license
 * as the original CKEditor software.
 */

CKEDITOR.editorConfig = function( config ) {
    // Define changes to default configuration here. For example:
    // config.language = 'fr';
    // config.uiColor = '#AADC6E';
    config.disableNativeSpellChecker = false;
    config.allowedContent = true;
    config.pasteFromWordPromptCleanup = false;
    config.pasteFromWordRemoveFontStyles = false;
    config.pasteFromWordRemoveStyles = false;
    config.tabSpaces = 4;
    config.uiColor = '#dddddd';
    config.fillEmptyBlocks = false;
    // config.toolbar = [[ 'Font', 'FontSize', 'JustifyLeft', 'JustifyCenter', 'JustifyRight','JustifyBlock', 'Link'],
    //     ,'/',
    //     ['Bold', 'Italic', 'Underline', 'TextColor', 'BGColor', '-', 'NumberedList', 'BulletedList', '-','Outdent','Indent' ]];

	config.toolbar = [
        { name: 'clipboard', items: [ 'Undo', 'Redo' ] },
        { name: 'editing', items: [ 'Find' ] },
        { name: 'insert', items: [ 'HorizontalRule', 'SpecialChar', 'EqnEditor'] },
        { name: 'document', items: ['Sourcedialog'] },
        { name: 'tools', items : ['About' ]},
        '/',
        { name: 'styles', items: [ 'Font', 'FontSize','Link', 'TrivParaSpacing','-', 'JustifyLeft', 'JustifyCenter', 'JustifyRight', 'JustifyBlock', '-' ] },

        '/',
        { name: 'basicstyles', items: [ 'Bold', 'Italic', 'Underline' ] },
        { name: 'colors', items: [ 'TextColor', 'BGColor' ] },
        { name: 'paragraph', items: [ 'NumberedList', 'BulletedList', 'ListProperties', 'Outdent', 'Indent' ] }

    ];

    config.removePlugins = 'sourcearea';

    // adjust the floading toolbar menu
    config.floatSpaceDockedOffsetY = 6;
    config.floatSpaceDockedOffsetX = -20;
    config.baseFloatZIndex = 10001;

	var locale = theLang.getLocale();
    config.language = (locale == 'pt' ? 'pt-br' : locale == 'zh' ? 'zh-cn' : locale);


	config.coreStyles_bold = {
        element: 'strong',
        overrides: 'b',
        childRule: function( element ) {
            return !element.is( 'a' );
        }
    };
    config.coreStyles_italic = {
        element: 'em',
        overrides: 'i',
        childRule: function( element ) {
            return !element.is( 'a' );
        }
    };
    //default blockedKeystrokes from ckeditor.js
    config.blockedKeystrokes =
        [
            CKEDITOR.CTRL+66,
            CKEDITOR.CTRL+73,
            CKEDITOR.CTRL+85
        ];

    //config.menu_groups ='clipboard,form,tablecell,tablecellproperties,tablerow,tablecolumn,table,anchor,link,image,flash,checkbox,radio,textfield,hiddenfield,imagebutton,button,select,textarea';
    config.menu_groups =	'clipboard,'+
        'undo,'+
        'loanchors,'+
        'select,'+
        'tablecell,tablecellproperties,tablerow,tablecolumn,table';
};

/*
{ name: 'document', items : [ 'Source','-','Save','NewPage','DocProps','Preview','Print','-','Templates' ] },
{ name: 'clipboard', items : [ 'Cut','Copy','Paste','PasteText','PasteFromWord','-','Undo','Redo' ] },
{ name: 'editing', items : [ 'Find','Replace','-','SelectAll','-','SpellChecker', 'Scayt' ] },
{ name: 'forms', items : [ 'Form', 'Checkbox', 'Radio', 'TextField', 'Textarea', 'Select', 'Button', 'ImageButton',
		'HiddenField' ] },
'/',
{ name: 'basicstyles', items : [ 'Bold','Italic','Underline','Strike','Subscript','Superscript','-','RemoveFormat' ] },
{ name: 'paragraph', items : [ 'NumberedList','BulletedList','-','Outdent','Indent','-','Blockquote','CreateDiv',
'-','JustifyLeft','JustifyCenter','JustifyRight','JustifyBlock','-','BidiLtr','BidiRtl' ] },
{ name: 'links', items : [ 'Link','Unlink','Anchor' ] },
{ name: 'insert', items : [ 'Image','Flash','Table','HorizontalRule','Smiley','SpecialChar','PageBreak','Iframe' ] },
'/',
{ name: 'styles', items : [ 'Styles','Format','Font','FontSize' ] },
{ name: 'colors', items : [ 'TextColor','BGColor' ] },
{ name: 'tools', items : [ 'Maximize', 'ShowBlocks','-','About' ] }
*/
