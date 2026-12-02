import { MediaAttachment, Status } from '@/types/mastodon.js';
import { faker } from '@faker-js/faker';

function generateAccount(): Status['account'] {
	return {
		acct: faker.internet.username(),
		avatar: faker.image.avatar(),
		avatarStatic: faker.image.avatar(),
		bot: true,
		createdAt: faker.date.past().toISOString(),
		displayName: '',
		emojis: [],
		/**
		 * masto (v8.0.1) types this key as `current_user`, but its response
		 * transformer camel-cases every key, so at runtime it arrives as
		 * `currentUser`. Mirror the runtime shape so round-tripped mocks match.
		 */
		featureApproval: {
			automatic: ['public'],
			manual: [],
			currentUser: 'automatic',
		} as unknown as Status['account']['featureApproval'],
		fields: [],
		followersCount: faker.number.int(),
		followingCount: faker.number.int(),
		group: false,
		header: '',
		headerStatic: '',
		id: faker.string.alphanumeric(),
		lastStatusAt: faker.date.recent().toISOString(),
		locked: false,
		note: '',
		roles: [],
		statusesCount: faker.number.int(),
		url: '',
		username: faker.internet.username(),
	};
}

export function generateStatus({
	createdAt,
}: {
	createdAt?: Date;
} = {}): Status {
	const creationString = createdAt?.toISOString()
		?? faker.date.recent().toISOString();

	return {
		account: generateAccount(),
		application: {
			name: faker.company.buzzAdjective(),
		},
		content: faker.lorem.sentence(),
		createdAt: creationString,
		editedAt: null,
		emojis: [],
		favouritesCount: faker.number.int(),
		id: faker.number.int().toString(),
		mediaAttachments: [],
		mentions: [],
		quoteApproval: {
			automatic: ['public'],
			manual: [],
			currentUser: 'automatic',
		},
		quotesCount: faker.number.int(),
		reblogsCount: faker.number.int(),
		repliesCount: faker.number.int(),
		sensitive: faker.datatype.boolean(),
		spoilerText: faker.lorem.sentence(),
		tags: [],
		uri: '',
		visibility: faker
			.helpers
			.arrayElement(['public', 'unlisted', 'private', 'direct']),
	};
}

export function generateMediaAttachment(): MediaAttachment {
	return {
		description: faker.lorem.sentence(),
		id: faker.number.int().toString(),
		previewUrl: faker.image.url(),
		textUrl: faker.internet.url(),
		type: faker.helpers.arrayElement(['image', 'video']),
		url: faker.image.url(),
	};
}
