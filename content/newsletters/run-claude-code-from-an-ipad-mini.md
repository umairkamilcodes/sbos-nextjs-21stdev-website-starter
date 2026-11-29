---
title: "Run Claude Code from an iPad Mini, with a session that never dies"
description: "Half of what the $198 Productivity Coach sets up: a private tunnel between your devices, a terminal session that survives lost wifi, and a backup you can push from anywhere."
date: "2026-09-09"
author: "Second Brain OS"
cover: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1200"
order: 4
product_id: claude-code-starter
campaign_id: ai-for-business-systems
---

An iPad Mini weighs 300 grams. That is four times lighter than a MacBook Air.

Bigger screen than a Pro Max phone. Fits in a backpack. Silent and weightless in your bag.

In 2030 the work-life balance is in which devices you choose and what you use them for. A phone with iMessage and calls, nothing else. An iPad Mini as the workhorse. The Mac at home doing the work.

## The iPad is a window, not a computer

Your Second Brain OS does not run on the iPad. Your knowledge is on the Mac. Claude Code is on the Mac. The iPad just needs a way in.

That way in is SSH, secure shell. It is how developers have reached computers on the other side of the world since before Google existed. You type on the small device, the Mac does the work, the screen comes back to you.

## Why the terminal, and not the app

Let us be honest about one thing, because most of the internet is not. Claude Code talks to Anthropic's model no matter how you run it. Terminal, VS Code, the desktop app, the browser — the model is in the cloud in every case. Anyone promising you an AI that never touches the internet is selling a local model, which is a different product at a different quality.

What actually differs between the ways of running it is **how much of the tool you get, and where your files live.**

The terminal is the complete version. Anthropic's own documentation says the VS Code extension runs a *subset* of the commands and skills, and that when you need one it does not have, the fix is to open the integrated terminal and run `claude` there. The app's escape hatch is the terminal. You may as well start in it.

The browser version does not run on your machine at all. It runs in Anthropic's own VM, and it gets your code by cloning a GitHub repository or uploading a bundle — untracked files never arrive. Your reflections folder is not a GitHub repository. It is a folder of notes on a disk in your house.

So the terminal is the only way to run Claude Code where it reads the real files on your own disk with every command available. That is what makes an hour of setup worth it.

Then you follow a YouTube tutorial, and you make two mistakes.

## Problem one: the front door

The tutorial says "open port 22". A port is a numbered door on your Mac for network traffic, and there are about 65,000 of them. Port 22 is the one the whole world knows to knock on.

So you open it, and your Mac is now a house on the internet with a sign that says "try passwords here".

Leave that door open for one evening and check the logs in the morning. Hundreds of attempts. A data centre in Ohio, a fridge in Shenzhen that someone forgot to update. They are not after you. They are after every open door on earth, and a script does the knocking while they sleep.

Your knowledge folder — years of notes, client work, the reflections you would not read aloud — sitting behind a password a bot might eventually guess.

The fix is not a better password. It is not having a door on the public internet at all.

## Problem two: the connection that dies and takes your work with it

You are at a coffee shop. Claude Code is twenty minutes into building your website. The wifi drops.

Over standard SSH, the terminal session on the Mac dies with the connection. Not pauses. Dies. You reconnect and get a blank cursor asking what you would like to do today.

Same thing when the iPad locks its screen. Same when you switch from wifi to 4G in the car park. Same when the battery goes.

The fix is a trick developers have used on servers for thirty years: session persistence. You are not running Claude Code from the iPad. You are peeking through a window at Claude Code running on the Mac. Close the window and the session is still there.

Set both up wrong and you do what everyone does: go back to carrying the laptop. Set both up right, once, and you never think about either again.

## What the Productivity Coach sets up

The [Productivity Coach](https://agents.umairkamil.com/recXj0NeMnIQ3BL2V) is $198, once, one afternoon. It is the second thing to buy after the [Knowledge Work Coach](/claude-code-knowledge-work-coach), and on the private side of your Second Brain OS it earns its place before anything else.

Three things, for this half of it:

- **A private tunnel.** Between your devices and nobody else's. Your Mac is invisible to the internet and visible to your iPad and iPhone. The door opens from inside the house.
- **A Claude Code session that never dies.** It lives on the Mac whether you are connected or not. Lid closes, wifi drops, battery dies. You reconnect and it is exactly where you left it, with the words you typed but had not sent still sitting there.
- **Your backup, if you want one.** It offers to put your folder in a private GitHub repository, and if you say yes it proves you can commit and push from the iPad, which is the part that works on the Mac and quietly fails from the small device when you set it up yourself. No trip back to the Mac to back up.

Setup is not called done until you have proved it from the second device: connect, run something, drop the connection on purpose, reconnect, find it all still there.

## That is living 2030

A MacBook Air at home doing the work. You at the beach, the café, the school run, or in bed at 3am when the best ideas arrive, with a screen the size of a paperback.

Fair warning: it is addictive.

A note on prices: every price in this series is the price inside its funnel, where each purchase unlocks the next. Bought on its own, outside the funnel, the same product can cost up to 30% more.

Next up: [the other half of the Productivity Coach](/productivity-coach), the part that reads what your receptionist, your Operator and you did this week, and tells you what was a distraction.
