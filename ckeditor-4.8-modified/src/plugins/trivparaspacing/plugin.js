/**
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