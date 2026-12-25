# Blasphemous (2019) design study

This is a text-based study of published walkthroughs, reviews and developer commentary. No direct footage playback, audio transcription or frame-by-frame measurement was verified. Timing values in COMBAT_DESIGN.md belong to DUAT. The encounter groups below are a design analysis, not an exhaustive record of every enemy or ending variant.

## Reading the fights

The [base-game boss walkthrough](https://www.blasphemous.wiki/bosses/blasphemous-bosses) and [community strategy notes](https://steamcommunity.com/sharedfiles/filedetails/?id=2457207670) describe different defensive problems. The last two columns are design decisions and test ideas for DUAT.

| Encounter and documented pattern | Principle for DUAT | Check |
| --- | --- | --- |
| Warden separates a body landing from a weapon wave. Ten Piedad adds roots and ranged pressure. | Make the first silhouette teach one response. Follow the king's axe with a floor wave. | Jump the wave and compare against dashing through the swing. |
| Our Lady pressures from overhead. Tres Angustias combines targets with a rising hazard. | Preserve a lane to watch the ground. Reward a strike that reaches several enemies. | Confirm a dive damages each nearby target once. |
| Perpetva and Esdras mix lightning and melee threats. | A forgiving warning should precede a demand to change defenses. | Compare priest aim with the sentinel's longer windup. |
| Melquíades depends on supports. Expósito presents vulnerable parts. | Vulnerability needs to read in the sprite. | Guard disappears during the sentinel lunge. Verify light versus heavy damage. |
| Quirce alternates rushes and ranged flame pressure. Crisanta punishes careless attacks into guard. | Give defense a payoff instead of permanent invulnerability. | Parry into a counter and verify guard cooldown after a miss. |
| Escribar and the Last Son gate damage behind changing defenses and position. | Reuse familiar rules while changing the arena at half health. | Win the court with and without the extra heart. |

[Golden Blades](https://www.neoseeker.com/blasphemous/Amanecida_of_the_Golden_Blades), [Bejeweled Arrow](https://www.neoseeker.com/blasphemous/Amanecida_of_the_Bejeweled_Arrow), [Chiselled Steel](https://www.neoseeker.com/blasphemous/Amanecida_of_the_Chiselled_Steel) and [Molten Thorn](https://www.neoseeker.com/blasphemous/Amanecida_of_the_Molten_Thorn) build variants around different weapons. The [Laudes fight](https://www.neoseeker.com/blasphemous/Laudies%2C_the_first_of_the_Amanecidas) revisits their patterns in a changed arena. DUAT should teach single hazards before combining them. In future arena tests, record any overlapping attack pair with no escape.

[Isidora](https://www.neoseeker.com/blasphemous/Isidora%2C_Voice_of_the_Dead) layers ranged danger over close attacks. [Sierpes](https://blasphemous.wiki.gg/wiki/Sierpes) turns a dangerous mouth into an attack opening. DUAT's king rests longer after a melee swing than after a cast. A player should be able to step back in after the wave. Test the delay against a held heavy strike. The alternate ending and every minor fight still need a separate footage review.

## Movement and feel

[Nintendo Life](https://www.nintendolife.com/reviews/switch-eshop/blasphemous) discusses the focused weapon set and evasive slide. [PC Gamer](https://www.pcgamer.com/blasphemous-review/) provides a second launch-era perspective. Launch reviews are not evidence of final patch behavior. The [controls guide](https://www.blasphemous.wiki/guide/blasphemous-controls) describes jump grace and contextual movement.

Our approach uses quick braking and a short grace period to make edge jumps reliable. Variable release separates short hops from full jumps. Air control should let players correct a landing without fighting momentum. Test a reversal and a buffered jump on both sides of the arch. Ledges, wall grips, ladders, drop-through, moving surfaces and stairs need separate geometry before implementation. Avoid making attack double as grab. Keep the room camera stable while giving the background a little look-ahead.

Animation priorities are a readable anticipation pose, a single damage event, recoil and a visible recovery. Heavy, counter and dive should retain independent timing even when sharing art. New animation frames for healing, death, climbing and execution remain outstanding. A future execution should require a deliberate input away from a shrine. For healing, compare the existing instant recovery against a short exposed window before changing balance. Checkpoint placement should let players retry an encounter without repeating the solved traversal puzzle.

## Tone and sound

[The Game Kitchen's account of Seville's influence](https://blog.playstation.com/?p=215830) illustrates how a place can inform a silhouette. DUAT builds around a falcon mask, mourning linen, a lost heart and the king's stolen name. The feather is both a landmark and the means to reach the high arch. Preserve the red eclipse as a bearing and cool the palette on descent.

The [official soundtrack listing](https://thegamekitchen.bandcamp.com/album/blasphemous) supplied credits and context only. No reference recordings were downloaded or used. DUAT separates sustained exploration sound from fast court percussion. Keep attack onsets short and test that the parry remains audible over the boss track. Evaluate transition tails and silence after death in headphones.
