/**
 * Client half of the bundle.
 *
 * `load()` only registers a lazy factory; the factory body runs when the
 * module is first materialized, and the object it returns is the Client
 * plugin (Cordis entry): `inject` names the services it waits for and
 * `apply` registers resources that are disposed with the plugin.
 */
window.__ModuleLoader__.load({
  id: '@local/dsh-plugin-dev-demo',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'dsh-plugin-dev-demo'

    /** Dictionaries for the `t` seat; `zh` and `en` are the two baselines. */
    const dictionaries = {
      zh: { badge: 'DSH 插件已生效' },
      en: { badge: 'DSH plugin is live' },
    }

    /** Rendered inside the `conversation.composer.dock` slot, under the composer. */
    function HelloBadge({ t }) {
      return h(
        'span',
        {
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            flex: 'none',
            gap: 6,
            padding: '1px 8px',
            borderRadius: 'var(--dsw-radius-sm)',
            color: 'var(--dsw-alias-label-tertiary)',
            fontFamily: 'inherit',
            fontSize: 'var(--dsh-content-font-size-secondary, 13px)',
            lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
            whiteSpace: 'nowrap',
          },
        },
        h('span', {
          style: {
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: 'var(--dsw-alias-state-business-primary)',
          },
        }),
        t('badge'),
      )
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, dictionaries), 'dsh-plugin-dev-demo: dictionaries')
        ctx.slots.inject('conversation.composer.dock', () =>
          ctx.slots.register(
            { name: 'conversation.composer.dock', id: 'dsh-plugin-dev-demo', order: 5, locale: NS },
            HelloBadge,
          ),
        )
      },
    }
  },
})
