# web3-gaming
new infrastructure
standalone web3 gaming servers are coming.
this will all be done manually by @Tgood91
we have Lua, luau, javascript, typescript, next.js, HTML5.
im going to be combining all the above, then trying to use RUST.
server/fuel.lua is the server-authoritative fuel ledger and gas sensor module. It tracks remaining liters by vehicle plate, calculates fuel burn and warning states (OK, LOW, CRITICAL, EMPTY) from Config.Vehicles and Config.Sensors.Gas, and processes refueling at "fuel" vendors using State.withLock and the Checks-Effects-Interactions (CEI) pattern.

server/fuel.lua
##########
im currently transporting to TypeScript.
