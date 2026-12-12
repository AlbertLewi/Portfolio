---
title: "Custom Recovery U-Bolt"
summary: "A custom 304 stainless steel U-bolt that anchors the main parachute to the recovery bulkhead on Arbalest Rocketry's Moose-1, sized for a predicted 20,000 N deployment shock."
tier: standard
order: 5
status: complete
tags: ["SolidWorks", "FEA", "Recovery", "Hand Calculations"]
cover: ../../assets/projects/custom-u-bolt/cad-render.png
coverAlt: "SolidWorks model of the custom stainless steel U-bolt"
coverFit: contain
coverBg: "#e4e4e4"
---

On Arbalest Rocketry's Moose-1 rocket, I designed the U-bolt that anchors the main parachute to the recovery bulkhead. It had to be a custom part because McMaster-Carr had no U-bolts rated for the predicted 20,000 N main deployment shock.

My first design, a 3/4" aluminum U-bolt, fell below the required 2.0 factor of safety in some spots in SolidWorks FEA. I changed my approach and designed the U-bolt around the constraint of a quick link with an adequate load rating, keeping both parts small to preserve parachute packing volume.

Using a U-bolt design guide, I switched to 304 stainless steel and calculated a 1.31 in bend radius and 1.13 in leg thickness before modelling. FEA then verified a factor of safety of 3.0 to 4.0.

I learned to size parts with calculations first, then use FEA to verify them.
