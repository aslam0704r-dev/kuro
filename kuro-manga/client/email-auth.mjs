// Reuse the inspected account primitives and store; the compiled export stays
// unchanged. Installed before its consumers capture the original module API.
import {
  computeReadingStats,
  loadStoredReadingSessions,
  recordReadingSession
} from './reading-stats.mjs';

export function emailAuthExtension(id, api, require) {
  const React = require(15),
    h = React.createElement,
    Text = require(202).default,
    View = require(123).default;
  const { useAccountStore } = require(1386),
    { AuthField, AuthButton } = require(1701),
    { styles } = require(1699),
    { cinema } = require(1379),
    { router } = require(11);

  if (id === 1700) {
    function CredentialForm({ mode = 'login' }) {
      const account = useAccountStore(),
        signup = mode === 'signup',
        emailOnly = mode === 'recovery' || mode === 'verification';
      const [method, setMethod] = React.useState('password'),
        [name, setName] = React.useState(''),
        [email, setEmail] = React.useState(''),
        [secret, setSecret] = React.useState('');
      const disabled = !account.configured || account.busy;
      const navigate = next => {
        useAccountStore.setState({ error: '', message: '' });
        router.replace({ pathname: '/account', params: { mode: next } });
      };
      async function submit() {
        if (signup && (secret.length < 12 || name.trim().length < 2 || name.trim().length > 60)) {
          useAccountStore.setState({
            error: 'Use a 2–60 character name and a password of at least 12 characters.'
          });
          return;
        }
        const action = signup
          ? 'signup'
          : mode === 'recovery'
            ? 'recovery'
            : mode === 'verification'
              ? 'verification'
              : method === 'password'
                ? 'login'
                : 'otp';
        if (await account.act(action, { name, email, password: secret, channel: 'email', address: email }))
          setSecret('');
      }
      const button = (label, onPress, props = {}) => h(AuthButton, { key: label, label, onPress, ...props });
      return h(
        React.Fragment,
        null,
        !signup && !emailOnly
          ? h(
              View,
              { accessibilityRole: 'tablist', style: { flexDirection: 'row', gap: 6, marginTop: 20 } },
              ...['password', 'email'].map(value =>
                h(
                  require(1382).PressableScale,
                  {
                    key: value,
                    accessibilityRole: 'tab',
                    accessibilityState: { selected: method === value },
                    accessibilityLabel: value === 'password' ? 'Password login' : 'Email OTP login',
                    onPress: () => {
                      setMethod(value);
                      setSecret('');
                    },
                    style: {
                      flex: 1,
                      paddingVertical: 14,
                      borderRadius: 14,
                      borderWidth: 1,
                      borderColor: method === value ? cinema.amber : '#544634',
                      backgroundColor: method === value ? '#362619' : '#171410',
                      alignItems: 'center'
                    }
                  },
                  h(
                    Text,
                    { style: { color: cinema.paper, fontSize: 11 } },
                    value === 'password' ? 'PASSWORD' : 'EMAIL OTP'
                  )
                )
              )
            )
          : null,
        signup ? h(AuthField, { label: 'Display name', value: name, onChange: setName, hint: 'Your name' }) : null,
        h(AuthField, { label: 'Email address', kind: 'email', value: email, onChange: setEmail, hint: 'you@example.com' }),
        signup || (!emailOnly && method === 'password')
          ? h(AuthField, {
              label: 'Password',
              kind: 'password',
              value: secret,
              onChange: setSecret,
              hint: 'At least 12 characters'
            })
          : null,
        !signup && !emailOnly && method === 'email'
          ? h(
              Text,
              { style: styles.privacy },
              'Use a one-time code sent to your email to sign in or create an account.'
            )
          : null,
        button(
          signup ? 'Create account' : emailOnly || method === 'email' ? 'Send verification code' : 'Sign in',
          submit,
          { disabled, busy: account.busy }
        ),
        !signup && !emailOnly
          ? h(
              React.Fragment,
              null,
              button('Continue with Google', () => account.act('google'), { disabled, secondary: true }),
              h(
                View,
                { style: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' } },
                button('Forgot password?', () => navigate('recovery'), { secondary: true }),
                button('Verify email', () => navigate('verification'), { secondary: true })
              )
            )
          : null,
        button(
          signup || emailOnly ? 'Back to sign in' : 'New here? Create an account',
          () => navigate(signup || emailOnly ? 'login' : 'signup'),
          { secondary: true }
        ),
        button('Continue as a guest', () => router.replace('/'), { secondary: true }),
        h(
          Text,
          { style: styles.privacy },
          'Sign in with your verified email or Google account. Library and reading progress remain on this device.'
        ),
        h(ReadingStatsStudioSection, null)
      );
    }
    return { ...api, CredentialForm };
  }

  function ReadingStatsStudioSection() {
    const historyMod = (() => {
      try {
        return require(1602);
      } catch {
        return null;
      }
    })();
    const historyEntries = historyMod?.useHistoryStore
      ? historyMod.useHistoryStore(s => s.entries || [])
      : [];
    const [metricMode, setMetricMode] = React.useState('both');
    const [sessionLogs, setSessionLogs] = React.useState(() => loadStoredReadingSessions());
    const [selectedDayKey, setSelectedDayKey] = React.useState(null);

    React.useEffect(() => {
      if (typeof window === 'undefined') return;
      const sync = () => setSessionLogs(loadStoredReadingSessions());
      window.addEventListener('kuro:reading-stats-updated', sync);
      return () => window.removeEventListener('kuro:reading-stats-updated', sync);
    }, []);

    const stats = React.useMemo(
      () =>
        computeReadingStats({
          historyEntries,
          sessionLogs,
          days: 7,
          includeBaselineWhenEmpty: true
        }),
      [historyEntries, sessionLogs]
    );

    const activeDay =
      stats.daily.find(d => d.dateKey === selectedDayKey) ||
      stats.daily[stats.daily.length - 1] ||
      stats.daily[0];

    const handleLogSession = () => {
      const next = recordReadingSession({
        mangaTitle: 'Solo Leveling',
        chapterTitle: 'Logged Studio Chapter',
        chaptersRead: 1,
        durationMinutes: 12,
        readAt: Date.now()
      });
      setSessionLogs(next);
    };

    if (typeof window === 'undefined' || typeof document === 'undefined') return null;

    const showChapters = metricMode === 'both' || metricMode === 'chapters';
    const showTime = metricMode === 'both' || metricMode === 'time';

    return h(
      'section',
      {
        'data-testid': 'kuro-reading-stats-dashboard',
        'aria-label': 'Profile Studio Reading Statistics Dashboard',
        style: {
          marginTop: '28px',
          padding: '24px',
          borderRadius: '20px',
          background: 'linear-gradient(145deg, #191612 0%, #100E0C 100%)',
          border: '1px solid rgba(240, 183, 123, 0.24)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45)',
          color: '#F4EFE6',
          boxSizing: 'border-box',
          width: '100%'
        }
      },
      h(
        'div',
        {
          style: {
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '14px',
            marginBottom: '20px'
          }
        },
        h(
          'div',
          { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
          h(
            'span',
            {
              style: {
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '2px',
                color: '#F0B77B',
                textTransform: 'uppercase'
              }
            },
            'PROFILE STUDIO · READING ANALYTICS'
          ),
          h(
            'h2',
            {
              style: {
                margin: 0,
                fontFamily: 'BebasNeue_400Regular, Impact, system-ui, sans-serif',
                fontSize: '34px',
                lineHeight: '38px',
                letterSpacing: '0.8px',
                color: '#F4EFE6'
              }
            },
            'READING STATISTICS DASHBOARD'
          ),
          h(
            'p',
            {
              style: {
                margin: 0,
                fontSize: '12px',
                color: '#B6A997',
                lineHeight: 1.5
              }
            },
            'Daily progress for chapters read and time spent reading across your active week.'
          )
        ),
        h(
          'div',
          {
            style: {
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '8px'
            }
          },
          ...[
            { id: 'both', label: 'Both Metrics' },
            { id: 'chapters', label: 'Chapters Read' },
            { id: 'time', label: 'Time Spent' }
          ].map(opt => {
            const active = metricMode === opt.id;
            return h(
              'button',
              {
                key: opt.id,
                type: 'button',
                'data-testid': `kuro-stats-mode-${opt.id}`,
                onClick: () => setMetricMode(opt.id),
                style: {
                  padding: '7px 13px',
                  borderRadius: '10px',
                  border: active
                    ? '1px solid #F0B77B'
                    : '1px solid rgba(255, 255, 255, 0.12)',
                  background: active
                    ? 'rgba(240, 183, 123, 0.18)'
                    : 'rgba(24, 21, 18, 0.85)',
                  color: active ? '#F4EFE6' : '#A89A88',
                  fontSize: '11px',
                  fontWeight: 700,
                  cursor: 'pointer'
                }
              },
              opt.label
            );
          }),
          h(
            'button',
            {
              type: 'button',
              'data-testid': 'kuro-log-reading-session',
              onClick: handleLogSession,
              style: {
                padding: '7px 13px',
                borderRadius: '10px',
                border: '1px solid rgba(52, 211, 153, 0.45)',
                background: 'rgba(16, 66, 58, 0.55)',
                color: '#6EE7B7',
                fontSize: '11px',
                fontWeight: 700,
                cursor: 'pointer'
              }
            },
            '+ Log Chapter (+12m)'
          )
        )
      ),
      h(
        'div',
        {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(135px, 1fr))',
            gap: '12px',
            marginBottom: '22px'
          }
        },
        h(
          'div',
          {
            'data-testid': 'kuro-stat-chapters-read',
            style: {
              padding: '15px 16px',
              borderRadius: '14px',
              background: 'rgba(240, 183, 123, 0.07)',
              border: '1px solid rgba(240, 183, 123, 0.22)'
            }
          },
          h(
            'div',
            {
              style: {
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '1.4px',
                color: '#F0B77B',
                textTransform: 'uppercase'
              }
            },
            'CHAPTERS READ (7D)'
          ),
          h(
            'div',
            {
              'data-testid': 'kuro-stat-chapters-value',
              style: {
                fontSize: '26px',
                fontWeight: 800,
                color: '#F4EFE6',
                marginTop: '6px',
                fontVariantNumeric: 'tabular-nums'
              }
            },
            `${stats.totals.totalChaptersRead} Chapters`
          ),
          h(
            'div',
            { style: { fontSize: '11px', color: '#B6A997', marginTop: '4px' } },
            `Daily avg: ${stats.totals.avgDailyChapters} ch / day`
          )
        ),
        h(
          'div',
          {
            'data-testid': 'kuro-stat-time-spent',
            style: {
              padding: '15px 16px',
              borderRadius: '14px',
              background: 'rgba(52, 211, 153, 0.07)',
              border: '1px solid rgba(52, 211, 153, 0.22)'
            }
          },
          h(
            'div',
            {
              style: {
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '1.4px',
                color: '#34D399',
                textTransform: 'uppercase'
              }
            },
            'TIME SPENT READING (7D)'
          ),
          h(
            'div',
            {
              'data-testid': 'kuro-stat-time-value',
              style: {
                fontSize: '26px',
                fontWeight: 800,
                color: '#F4EFE6',
                marginTop: '6px',
                fontVariantNumeric: 'tabular-nums'
              }
            },
            stats.totals.totalMinutesRead >= 60
              ? `${stats.totals.formattedTotalTime} (${stats.totals.totalMinutesRead}m)`
              : `${stats.totals.totalMinutesRead} mins`
          ),
          h(
            'div',
            { style: { fontSize: '11px', color: '#B6A997', marginTop: '4px' } },
            `Daily avg: ${stats.totals.formattedAvgDailyTime} / day`
          )
        ),
        h(
          'div',
          {
            'data-testid': 'kuro-stat-streak',
            style: {
              padding: '15px 16px',
              borderRadius: '14px',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }
          },
          h(
            'div',
            {
              style: {
                fontSize: '10px',
                fontWeight: 800,
                letterSpacing: '1.4px',
                color: '#D5B587',
                textTransform: 'uppercase'
              }
            },
            'DAILY PROGRESS STREAK'
          ),
          h(
            'div',
            {
              style: {
                fontSize: '26px',
                fontWeight: 800,
                color: '#F4EFE6',
                marginTop: '6px',
                fontVariantNumeric: 'tabular-nums'
              }
            },
            `${stats.totals.currentStreakDays} Days`
          ),
          h(
            'div',
            { style: { fontSize: '11px', color: '#B6A997', marginTop: '4px' } },
            `Peak: ${stats.totals.peakDay.dayLabel} (${stats.totals.peakDay.chaptersRead} ch · ${stats.totals.peakDay.formattedTime})`
          )
        )
      ),
      h(
        'div',
        {
          'data-testid': 'kuro-reading-stats-chart',
          role: 'region',
          'aria-label': 'Daily progress bar chart for chapters read and time spent reading',
          style: {
            padding: '18px 16px 14px 16px',
            borderRadius: '16px',
            background: '#0D0C0A',
            border: '1px solid rgba(213, 181, 135, 0.16)'
          }
        },
        h(
          'div',
          {
            style: {
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              marginBottom: '14px'
            }
          },
          h(
            'span',
            {
              style: {
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                color: '#D5B587'
              }
            },
            'Daily Progress Bar Chart (Last 7 Days)'
          ),
          h(
            'div',
            { style: { display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' } },
            showChapters
              ? h(
                  'span',
                  {
                    style: {
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '11px',
                      color: '#E4D7C3'
                    }
                  },
                  h('span', {
                    style: {
                      width: '10px',
                      height: '10px',
                      borderRadius: '3px',
                      background: 'linear-gradient(180deg, #F0B77B 0%, #B87D3E 100%)'
                    }
                  }),
                  'Chapters Read'
                )
              : null,
            showTime
              ? h(
                  'span',
                  {
                    style: {
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '11px',
                      color: '#E4D7C3'
                    }
                  },
                  h('span', {
                    style: {
                      width: '10px',
                      height: '10px',
                      borderRadius: '3px',
                      background: 'linear-gradient(180deg, #34D399 0%, #059669 100%)'
                    }
                  }),
                  'Time Spent Reading (min)'
                )
              : null
          )
        ),
        h(
          'div',
          {
            style: {
              display: 'grid',
              gridTemplateColumns: `repeat(${stats.daily.length}, minmax(0, 1fr))`,
              gap: '8px',
              alignItems: 'end',
              minHeight: '190px',
              paddingTop: '12px',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
            }
          },
          ...stats.daily.map(day => {
            const isSelected = activeDay?.dateKey === day.dateKey;
            return h(
              'div',
              {
                key: day.dateKey,
                'data-testid': `kuro-chart-day-${day.dateKey}`,
                onClick: () => setSelectedDayKey(day.dateKey),
                style: {
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  height: '175px',
                  padding: '6px 4px 8px 4px',
                  borderRadius: '10px',
                  background: isSelected ? 'rgba(240, 183, 123, 0.08)' : 'transparent',
                  cursor: 'pointer'
                }
              },
              h(
                'div',
                {
                  style: {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1px',
                    marginBottom: '6px',
                    fontSize: '10px',
                    fontVariantNumeric: 'tabular-nums'
                  }
                },
                showChapters
                  ? h(
                      'span',
                      { style: { color: '#F0B77B', fontWeight: 700 } },
                      `${day.chaptersRead}ch`
                    )
                  : null,
                showTime
                  ? h(
                      'span',
                      { style: { color: '#34D399', fontWeight: 600 } },
                      `${day.minutesRead}m`
                    )
                  : null
              ),
              h(
                'div',
                {
                  style: {
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                    gap: '4px',
                    width: '100%',
                    height: '118px'
                  }
                },
                showChapters
                  ? h('div', {
                      'data-testid': `kuro-bar-chapters-${day.dateKey}`,
                      'data-value': String(day.chaptersRead),
                      title: `${day.dayLabel} (${day.shortDate}): ${day.chaptersRead} chapters read`,
                      style: {
                        width: showTime ? '13px' : '22px',
                        maxWidth: '42%',
                        height: `${day.chaptersHeightPct}%`,
                        minHeight: '6px',
                        borderRadius: '5px 5px 2px 2px',
                        background: 'linear-gradient(180deg, #F0B77B 0%, #B87D3E 100%)',
                        boxShadow: day.isToday ? '0 0 12px rgba(240, 183, 123, 0.45)' : 'none'
                      }
                    })
                  : null,
                showTime
                  ? h('div', {
                      'data-testid': `kuro-bar-time-${day.dateKey}`,
                      'data-value': String(day.minutesRead),
                      title: `${day.dayLabel} (${day.shortDate}): ${day.minutesRead} minutes spent reading`,
                      style: {
                        width: showChapters ? '13px' : '22px',
                        maxWidth: '42%',
                        height: `${day.minutesHeightPct}%`,
                        minHeight: '6px',
                        borderRadius: '5px 5px 2px 2px',
                        background: 'linear-gradient(180deg, #34D399 0%, #059669 100%)',
                        boxShadow: day.isToday ? '0 0 12px rgba(52, 211, 153, 0.4)' : 'none'
                      }
                    })
                  : null
              )
            );
          })
        ),
        h(
          'div',
          {
            style: {
              display: 'grid',
              gridTemplateColumns: `repeat(${stats.daily.length}, minmax(0, 1fr))`,
              gap: '8px',
              paddingTop: '8px'
            }
          },
          ...stats.daily.map(day =>
            h(
              'div',
              {
                key: `label-${day.dateKey}`,
                style: {
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '2px'
                }
              },
              h(
                'span',
                {
                  style: {
                    fontSize: '11px',
                    fontWeight: day.isToday ? 800 : 600,
                    color: day.isToday ? '#F0B77B' : '#E4D7C3'
                  }
                },
                day.isToday ? 'Today' : day.dayLabel
              ),
              h(
                'span',
                {
                  style: {
                    fontSize: '9px',
                    color: '#9F9383'
                  }
                },
                day.shortDate
              )
            )
          )
        ),
        activeDay
          ? h(
              'div',
              {
                'data-testid': 'kuro-chart-selected-summary',
                style: {
                  marginTop: '12px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  fontSize: '11px',
                  color: '#C9BCA8'
                }
              },
              h(
                'span',
                null,
                `${activeDay.isToday ? 'Today' : activeDay.dayLabel} (${activeDay.shortDate}): `,
                h(
                  'strong',
                  { style: { color: '#F0B77B' } },
                  `${activeDay.chaptersRead} chapters read`
                ),
                ' · ',
                h(
                  'strong',
                  { style: { color: '#34D399' } },
                  `${activeDay.minutesRead} min (${activeDay.formattedTime}) spent reading`
                )
              ),
              activeDay.titles?.length
                ? h(
                    'span',
                    { style: { color: '#9F9383' } },
                    `Series: ${activeDay.titles.slice(0, 3).join(', ')}`
                  )
                : null
            )
          : null
      )
    );
  }

  const copies = new Map([
    [
      'Connect a Supabase project and configure email, SMS and Google providers to activate these options. No code has been sent and no account has been created.',
      'Connect a Supabase project and configure email and Google sign-in to activate these options. No code has been sent and no account has been created.'
    ],
    [
      'Verification confirms control of an email or phone—not a person’s real-world identity. Your library is still device-local.',
      'Your email is verified. Your library and reading progress remain on this device.'
    ]
  ]);
  const rewrite = node => {
    if (typeof node === 'string') return copies.get(node) || node;
    if (Array.isArray(node)) return node.map(rewrite);
    if (!React.isValidElement(node)) return node;
    return React.cloneElement(node, {}, rewrite(node.props.children));
  };

  if (id === 1703) {
    const Original = api.AccountPanel;
    return {
      ...api,
      AccountPanel: function EmailAccountPanel(props) {
        return h(
          React.Fragment,
          null,
          rewrite(Original(props)),
          h(ReadingStatsStudioSection, null)
        );
      }
    };
  }

  const Original = api.AuthScreen;
  return {
    ...api,
    AuthScreen: function EmailAuthScreen(props) {
      return rewrite(Original(props));
    }
  };
}
