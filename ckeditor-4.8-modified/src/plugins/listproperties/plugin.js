/**
 * @license Copyright (c) 2003-2017, CKSource - Frederico Knabben. All rights reserved.
 * For licensing, see LICENSE.md or https://ckeditor.com/legal/ckeditor-oss-license
 * 
 * MODIFIED BY LECTORA ONLINE
 * This file has been modified from the original CKEditor distribution.
 * This plugin provides integration with Lectora Online's list properties dialog.
 * 
 * Original source: https://ckeditor.com/
 * License: LGPL v2.1 (https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html)
 * Modified: Multiple dates - see git history for detailed change log
 * 
 * This modified version is distributed under the same LGPL v2.1 license
 * as the original CKEditor software.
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
