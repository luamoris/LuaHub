# Normalization

Suppose a booking export repeats the event title and customer display name for each booking. The booking determines its customer and event; the customer and event identifiers determine their respective names.

The repeated names are not independently authoritative facts about a booking unless the domain specifically requires historical snapshots.

Separate these relations:

- customers: customer identity and current display name.
- events: event identity and current title.
- reservations: booking identity and references to its customer and event, with booking attributes.

A name change now affects its authoritative row. A reporting query joins the records when it needs current names.

If the contract requires the exact title displayed at the time of booking, model that historical fact explicitly. It has a different meaning from the current title and is not automatically an erroneous duplicate.
