import { describe, expect, it } from 'vitest';
import { extractUnboundProfileIds, extractUserIdFromProfileHtml } from './igProfileLookup';

describe('extractUserIdFromProfileHtml', () => {
  it('does not treat a bare profilePage id as this account', () => {
    expect(
      extractUserIdFromProfileHtml(
        '<script>{"logging_page_id":"profilePage_5537015771"}</script>',
        'someone',
      ),
    ).toBeNull();
  });

  it('prefers the id next to the username over an earlier profilePage id', () => {
    const html =
      '{"logging_page_id":"profilePage_1111111111","username":"cristotac21","id":"222333444"}';
    expect(extractUserIdFromProfileHtml(html, 'cristotac21')).toBe('222333444');
  });

  it('reads id next to the matching username', () => {
    const html = JSON.stringify({
      user: { username: 'cristotac21', id: '222333444' },
    });
    expect(extractUserIdFromProfileHtml(html, 'cristotac21')).toBe('222333444');
  });

  it('does not pick a random unrelated id when username is absent', () => {
    expect(extractUserIdFromProfileHtml('{"id":"99999999","username":"other"}', 'cristotac21')).toBeNull();
  });
});

describe('extractUnboundProfileIds', () => {
  it('lists profilePage and target ids without duplicates', () => {
    const html = 'profilePage_5537015771 "target_id":"99887766" profilePage_5537015771';
    expect(extractUnboundProfileIds(html)).toEqual(['5537015771', '99887766']);
  });
});
