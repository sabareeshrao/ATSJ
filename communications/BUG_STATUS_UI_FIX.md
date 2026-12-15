# Independent bug indicator

The previous implementation used open defects as a condition for displaying the communications pane, producing empty popups. The main footer now renders the status independently next to Connections. Communication visibility depends only on new arrivals and dismissal state.

Static checks verified removal of the status-only communication path and the new footer placement. Registry scenario review across 142 replay positions (including step 0): 64 quiet positions, 78 arrival positions, 30 quiet positions with visible bug chips. Day 002 steps 24–26 retain red, step 27 changes to green. Reverse navigation derives status from current replay position. No actual browser rendering test performed.

No curriculum data or replay IDs changed.
