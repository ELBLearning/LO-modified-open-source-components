/**
 * MODIFIED BY LECTORA ONLINE
 * This file is a custom plugin created for Lectora Online's CKEditor integration.
 * It provides paragraph spacing functionality specific to Lectora Online's requirements.
 * 
 * Based on CKEditor plugin architecture and conventions.
 * License: LGPL v2.1 (compatible with CKEditor's licensing)
 * Created: Custom development for Lectora Online
 * Modified: Multiple dates - see git history for detailed change log
 * 
 * This plugin is distributed under LGPL v2.1 license to maintain
 * compatibility with CKEditor's licensing requirements.
 * 
 * @fileOverview The "paragraph spacing" plugin provides an editor command that
 *               opens the LO Paragraph Spacing dialogue.
 */

( function() {
    CKEDITOR.plugins.add( 'trivparaspacing', {
        icons: 'trivparaspacing', // %REMOVE_LINE_CORE%
        init: function( editor ) {
            editor.ui.addButton && editor.ui.addButton( 'TrivParaSpacing', {
                label: gs.PARASPACING,
                command: 'trivparaspacing',
                toolbar: 'paragraph'
            } );
        }
    });
} )();