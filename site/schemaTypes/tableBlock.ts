import {defineArrayMember, defineField, defineType} from 'sanity'

type RichTableCell = {
  _type?: 'richCell'
  content?: Array<{
    _type?: string
    children?: Array<{text?: string}>
  }>
}

type TableCellValue = string | RichTableCell

function cellToPlainText(cell: TableCellValue): string {
  if (typeof cell === 'string') return cell
  if (cell && typeof cell === 'object' && Array.isArray(cell.content)) {
    return cell.content
      .filter((b) => b?._type === 'block')
      .map((b) => (b.children || []).map((c) => c.text || '').join(''))
      .join(' ')
      .trim()
  }
  return ''
}

export const tableBlock = defineType({
  name: 'tableBlock',
  title: 'Tabela',
  type: 'object',
  fields: [
    defineField({
      name: 'caption',
      title: 'Legenda (opcional)',
      type: 'string',
      description: 'Legenda exibida abaixo ou acima da tabela, se desejar.',
    }),
    defineField({
      name: 'headers',
      title: 'Cabeçalhos das colunas',
      type: 'array',
      of: [defineArrayMember({type: 'string'})],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'rows',
      title: 'Linhas da tabela',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'tableRow',
          title: 'Linha',
          type: 'object',
          fields: [
            defineField({
              name: 'cells',
              title: 'Células',
              type: 'array',
              description:
                'Cada célula aceita texto, negrito, itálico e links clicáveis (externos ou internos).',
              of: [
                defineArrayMember({
                  name: 'richCell',
                  title: 'Célula',
                  type: 'object',
                  fields: [
                    defineField({
                      name: 'content',
                      title: 'Conteúdo da célula',
                      type: 'array',
                      of: [
                        defineArrayMember({
                          type: 'block',
                          styles: [{title: 'Normal', value: 'normal'}],
                          lists: [],
                          marks: {
                            decorators: [
                              {title: 'Negrito', value: 'strong'},
                              {title: 'Itálico', value: 'em'},
                              {title: 'Sublinhado', value: 'underline'},
                            ],
                            annotations: [
                              {
                                name: 'link',
                                type: 'object',
                                title: 'Link',
                                fields: [
                                  {
                                    name: 'href',
                                    type: 'url',
                                    title: 'URL',
                                    description:
                                      'URL externa (https://...) ou link interno (/blog/...).',
                                    validation: (rule) =>
                                      rule.uri({
                                        allowRelative: true,
                                        scheme: ['http', 'https', 'mailto', 'tel'],
                                      }),
                                  },
                                  {
                                    name: 'blank',
                                    type: 'boolean',
                                    title: 'Abrir em nova aba',
                                    initialValue: true,
                                  },
                                ],
                              },
                            ],
                          },
                        }),
                      ],
                    }),
                  ],
                  preview: {
                    select: {content: 'content'},
                    prepare({content}: {content?: RichTableCell['content']}) {
                      const text = cellToPlainText({_type: 'richCell', content})
                      return {
                        title: text || 'Célula vazia',
                      }
                    },
                  },
                }),
              ],
              validation: (rule) => rule.required().min(1),
            }),
          ],
          preview: {
            select: {cells: 'cells'},
            prepare({cells}: {cells?: TableCellValue[]}) {
              const texts = Array.isArray(cells)
                ? cells.map(cellToPlainText).filter(Boolean)
                : []
              return {
                title: texts.length > 0 ? texts.join(' | ') : 'Linha vazia',
              }
            },
          },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {
    select: {
      caption: 'caption',
      headers: 'headers',
      rows: 'rows',
    },
    prepare({
      caption,
      headers,
      rows,
    }: {
      caption?: string
      headers?: string[]
      rows?: unknown[]
    }) {
      const colCount = Array.isArray(headers) ? headers.length : 0
      const rowCount = Array.isArray(rows) ? rows.length : 0
      return {
        title: caption || (Array.isArray(headers) && headers.length > 0 ? headers.join(' | ') : 'Tabela'),
        subtitle: `Tabela (${colCount} colunas, ${rowCount} linhas)`,
      }
    },
  },
})

