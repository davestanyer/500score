import { ReactNode } from 'react';
import {
  BASE_SCORES,
  LEVELS,
  OPPOSITION_TRICK_POINTS,
  SUIT_NAMES,
  TRUMP_SUITS,
} from '../constants/scoring';
import { calculateBidPoints } from '../utils/scoring';
import Card from './ui/Card';
import SuitIcon from './ui/SuitIcon';

export default function ScoringReference() {
  return (
    <Card title="Scoring">
      <table className="w-full border-3 text-right tabular-nums">
        <thead className="border-b-3 bg-sunk">
          <tr>
            <th scope="col" className="p-2 text-left">
              Level
            </th>
            {TRUMP_SUITS.map((suit) => (
              <th
                key={suit}
                scope="col"
                aria-label={SUIT_NAMES[suit]}
                className="p-2"
              >
                {suit === 'No-Trump' ? (
                  'NT'
                ) : (
                  <SuitIcon suit={suit} className="ml-auto h-5 w-5" />
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {LEVELS.map((level) => (
            <tr key={level} className="border-b border-ink last:border-0">
              <th scope="row" className="p-2 text-left font-black">
                {level}
              </th>
              {TRUMP_SUITS.map((suit) => (
                <td key={suit} className="p-2 font-medium">
                  {calculateBidPoints(level, suit)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="mt-4 space-y-2">
        <li>
          <strong>Misere: {BASE_SCORES['Misere']} points.</strong> Higher than
          7, lower than 8. Can only bid after someone bids 7.
        </li>
        <li>
          <strong>Open Misere: {BASE_SCORES['Open Misere']} points.</strong>
        </li>
        <li>
          Non-bidding team earns {OPPOSITION_TRICK_POINTS} points per trick won,
          except in a Misere.
        </li>
        <li>
          To win, a team must make its own bid and have 500 points or more.
        </li>
      </ul>

      <div className="mt-4 space-y-3">
        <Rules title="Joker Rules">
          <h3 className="font-bold">Trump Suit Contract</h3>
          <p>
            <strong>a)</strong> When there is a Trump Suit Contract, the joker
            belongs to that suit and becomes the highest trump card. It must be
            played if necessary to follow suit and can be played even if you
            have suit cards still in your hand.
          </p>
          <h3 className="font-bold">No Trump Contract</h3>
          <p>
            <strong>b)</strong> In a No Trump Contract, the joker is a suit by
            itself, but is also the highest card of any suit and wins any trick
            in which it is legally played.
          </p>
          <p>
            <strong>c)</strong> In a No Trump Contract, the holder of the joker
            cannot play it if they can follow suit to the led suit. The joker
            can only be used to trump in if the player holding the joker does
            not have any of the suit led.
          </p>
          <p>
            <strong>d)</strong> In a No Trump Contract, if the player leads the
            joker, they must specify the suit that others must play to, but the
            joker wins the trick.
          </p>
          <p>
            <strong>e)</strong> In a No Trump Contract, a player can lead the
            joker, and specify a suit, even if the player is holding cards still
            in their hand of that suit.
          </p>
          <p>
            <strong>f)</strong> In a No Trump Contract, the player holding the
            joker may lay off a led suit and use the joker later on to trump in
            on that same suit.
          </p>
        </Rules>

        <Rules title="Bidding Rules">
          <h3 className="font-bold">Re-entering Bidding</h3>
          <p>
            <strong>When someone changes suit:</strong> You can ALWAYS re-enter
            bidding, even if you passed before
          </p>
          <p>
            <strong>When someone increases their bid:</strong> You can ALWAYS
            re-enter bidding
          </p>
          <p>
            <strong>Once you re-enter:</strong> Normal bidding rules apply: each
            bid must be higher value than the current bid
          </p>
          <h3 className="font-bold">Changing Your Own Bid</h3>
          <p>
            <strong>If others have bid against you:</strong> You can change suit
            once OR increase your bid once
          </p>
          <p>
            <strong>If you&apos;re the only bidder:</strong> You can only
            increase (not change suit) and only once
          </p>
          <p>
            <strong>After you change/increase:</strong> Others get a chance to
            re-enter bidding
          </p>
          <p>
            <strong>If nobody re-enters:</strong> Your changed/increased bid
            stands as the contract
          </p>
          <p>
            <strong>Key Principle:</strong> Bid changes and increases give
            everyone a fresh opportunity to participate in the bidding
          </p>
        </Rules>
      </div>
    </Card>
  );
}

function Rules({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="border-3">
      <summary className="min-h-11 cursor-pointer px-3 py-3 font-extrabold hover:bg-gold hover:text-coal">
        {title}
      </summary>
      <div className="space-y-3 border-t-3 p-3 leading-relaxed">{children}</div>
    </details>
  );
}
