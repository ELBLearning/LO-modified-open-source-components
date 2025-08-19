/**
 * @license Copyright (c) 2003-2017, CKSource - Frederico Knabben. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 */

/**
 * @fileOverview The "listproperties" plugin provides an editor command that
 *               opens the LO list properties dialogue.
 */

( function() {
	CKEDITOR.plugins.add( 'listproperties', {
		icons: 'listproperties', // %REMOVE_LINE_CORE%
		init: function( editor ) {
			editor.ui.addButton && editor.ui.addButton( 'ListProperties', {
				label: gs.LISTPROP,
				command: 'loListProp',
				toolbar: 'paragraph,3'
			} );
		}
	});
} )();
