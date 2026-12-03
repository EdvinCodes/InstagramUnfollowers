import { describe, expect, it } from 'vitest';
import {
  didFriendshipActionSucceed,
  findGraphqlFriendship,
  jazoest,
  parseFriendshipStatus,
  parseInstagramGraphql,
  readIgWebConfig,
  readRelationshipCleared,
  readWebSessionTokens,
  resolveDestroyConfirmation,
} from './growthApi';

describe('parseFriendshipStatus', () => {
  it('reads root-level Instagram show() fields', () => {
    expect(
      parseFriendshipStatus({
        following: false,
        outgoing_request: true,
        followed_by: false,
      }),
    ).toEqual({ following: false, outgoingRequest: true, followedBy: false });
  });

  it('reads nested friendship_status from web_profile_info', () => {
    expect(
      parseFriendshipStatus({
        id: '123',
        friendship_status: { following: false, outgoing_request: true },
      }),
    ).toEqual({ following: false, outgoingRequest: true, followedBy: null });
  });

  it('does not treat a missing nested object as not-pending', () => {
    expect(parseFriendshipStatus({ id: '123', username: 'leiirealj' })).toBeNull();
  });
});

describe('didFriendshipActionSucceed', () => {
  it('does not treat a bare 200 body as an unfollow', () => {
    expect(didFriendshipActionSucceed('destroy', '{"status":"ok"}')).toBeNull();
  });

  it('rejects an unfollow that leaves following true', () => {
    expect(
      didFriendshipActionSucceed(
        'destroy',
        '{"status":"ok","friendship_status":{"following":true,"outgoing_request":false}}',
      ),
    ).toBe(false);
  });

  it('accepts an unfollow only when the relationship is gone', () => {
    expect(
      didFriendshipActionSucceed(
        'destroy',
        '{"status":"ok","friendship_status":{"following":false,"outgoing_request":false}}',
      ),
    ).toBe(true);
  });

  it('treats feedback_required as a failed action', () => {
    expect(didFriendshipActionSucceed('destroy', '{"message":"feedback_required","status":"fail"}')).toBe(
      false,
    );
  });

  it('does not treat a destroy with only following false as success', () => {
    expect(
      didFriendshipActionSucceed('destroy', '{"status":"ok","friendship_status":{"following":false}}'),
    ).toBeNull();
  });
});

describe('readRelationshipCleared', () => {
  it('is true only when both flags are false', () => {
    expect(readRelationshipCleared({ following: false, outgoing_request: false })).toBe(true);
    expect(readRelationshipCleared({ following: true, outgoing_request: false })).toBe(false);
    expect(readRelationshipCleared({ following: false, outgoing_request: true })).toBe(false);
  });

  it('is unknown when a flag is missing', () => {
    expect(readRelationshipCleared({ following: false })).toBeNull();
    expect(readRelationshipCleared({ status: 'ok' })).toBeNull();
  });
});

describe('resolveDestroyConfirmation', () => {
  it('does not confirm a cancel from following-list absence when show is incomplete', () => {
    expect(
      resolveDestroyConfirmation({
        purpose: 'cancel',
        reported: null,
        shownCleared: null,
        stillInFollowing: false,
      }),
    ).toBe('unknown');
  });

  it('confirms an unfollow when the account is gone from the following list', () => {
    expect(
      resolveDestroyConfirmation({
        purpose: 'unfollow',
        reported: null,
        shownCleared: null,
        stillInFollowing: false,
      }),
    ).toBe('yes');
  });

  it('trusts a complete show over the following list', () => {
    expect(
      resolveDestroyConfirmation({
        purpose: 'cancel',
        reported: null,
        shownCleared: true,
        stillInFollowing: null,
      }),
    ).toBe('yes');
    expect(
      resolveDestroyConfirmation({
        purpose: 'unfollow',
        reported: null,
        shownCleared: false,
        stillInFollowing: false,
      }),
    ).toBe('no');
  });
});

describe('readIgWebConfig', () => {
  it('reads the claim, rollout hash and asbd id embedded in the page', () => {
    const html =
      '{"www_claim":"hmac.AR123","rollout_hash":"1026488586","ASBD_ID":359341,"other":1}';
    expect(readIgWebConfig(html)).toEqual({
      wwwClaim: 'hmac.AR123',
      ajaxId: '1026488586',
      asbdId: '359341',
    });
  });
});

describe('readWebSessionTokens', () => {
  it('reads fb_dtsg and lsd from the instagram page payload', () => {
    const html =
      '["DTSGInitialData",[],{"token":"NAf-dtsg"}],["LSD",[],{"token":"Adlsd"}],"client_revision":1026488586';
    expect(readWebSessionTokens(html)).toEqual({
      fbDtsg: 'NAf-dtsg',
      lsd: 'Adlsd',
      revision: '1026488586',
    });
  });

  it('returns null when either token is missing', () => {
    expect(readWebSessionTokens('{"LSD":[],{"token":"only-lsd"}}')).toBeNull();
  });
});

describe('jazoest', () => {
  it('prefixes the char-code sum with 2', () => {
    expect(jazoest('AB')).toBe(`2${'A'.charCodeAt(0) + 'B'.charCodeAt(0)}`);
  });
});

describe('parseInstagramGraphql', () => {
  it('strips the anti-hijacking prefix and rejects an HTML page', () => {
    expect(parseInstagramGraphql('for (;;);{"data":{"ok":true}}')).toEqual({ data: { ok: true } });
    expect(parseInstagramGraphql('<!DOCTYPE html><html></html>')).toBeNull();
  });
});

describe('findGraphqlFriendship', () => {
  it('finds friendship_status nested under the mutation payload', () => {
    expect(
      findGraphqlFriendship({
        xdt_destroy_friendship: {
          friendship_status: { following: false, outgoing_request: false },
        },
      }),
    ).toEqual({ following: false, outgoingRequest: false });
  });
});
