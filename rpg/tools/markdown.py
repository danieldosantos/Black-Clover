"""Compatibilidade local para o gerador editorial sem depender de pip."""
from markdown_it import MarkdownIt

def markdown(source, extensions=None):
    md = MarkdownIt('commonmark', {'html': True}).enable('table').enable('strikethrough')
    return md.render(source)
