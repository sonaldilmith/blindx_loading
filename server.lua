local ENABLE_HANDOVER = true

if not ENABLE_HANDOVER then return end

AddEventHandler('playerConnecting', function(name, _, deferrals)
    deferrals.defer()
    Wait(0)

    local playerName = (type(name) == 'string' and name ~= '') and name or 'Citizen'
    local activePlayers = #GetPlayers()
    local maxCapacity = GetConvarInt('sv_maxclients', 48)

    deferrals.handover({
        name       = playerName,
        players    = activePlayers,
        maxPlayers = maxCapacity
    })

    Wait(0)
    deferrals.done()
end)
