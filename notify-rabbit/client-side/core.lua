-----------------------------------------------------------------------------------------------------------------------------------------
-- VRP (Apenas para Tunnel/Proxy)
-----------------------------------------------------------------------------------------------------------------------------------------
local Tunnel = module("vrp", "lib/Tunnel")
local Proxy = module("vrp", "lib/Proxy")
vRP = Proxy.getInterface("vRP")
vRPS = Tunnel.getInterface("vRP")
-----------------------------------------------------------------------------------------------------------------------------------------
-- CONNECTION
-----------------------------------------------------------------------------------------------------------------------------------------
cRP = {}
local resourceName = GetCurrentResourceName()
Tunnel.bindInterface(resourceName, cRP)
vSERVER = Tunnel.getInterface(resourceName)
RegisterNetEvent("NotifyRabbit")
AddEventHandler("NotifyRabbit", function(type, message, timeout)
    SendNUIMessage({
        Action = "SHOW_NOTIFICATION",
        notificationType = type,
        message = message,
        timeout = timeout
    })
end)