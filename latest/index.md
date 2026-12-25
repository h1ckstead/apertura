# Apertura Explore variable stars

[Windows Installer](<https://github.com/h1ckstead/apertura/releases/download/v0.1.0rc1/Apertura-0.1.0rc1-Installer.zip>)

Windows 10 (22H2) or later  
64-bit (x64)

[Windows Portable](<https://github.com/h1ckstead/apertura/releases/download/v0.1.0rc1/Apertura-0.1.0rc1-Portable.zip>)

Windows 10 (22H2) or later  
64-bit (x64)

[Download for macOS](<https://github.com/h1ckstead/apertura/releases/download/v0.1.0rc1/Apertura-0.1.0rc1.dmg>)

macOS 12.3 or later  
Intel &amp; Apple silicon

[Installation instructions](<https://h1ckstead.github.io/apertura/latest/downloading-installing.html>) | [Earlier versions](<https://github.com/h1ckstead/apertura/releases>)

Apertura is a desktop application for astronomical photometry, designed primarily for amateur astronomers observing variable stars with DSLR and mirrorless cameras.

Photometry has a fairly steep learning curve. Beyond photographing and processing astronomical images, you need to understand how your camera behaves, choose suitable reference stars and learn how to assess the quality of your measurements. I developed Apertura to make these aspects of photometry easier without hiding the science behind them. Its photometric workflow is guided by the recommendations of the [American Association of Variable Star Observers (AAVSO)](<https://aavso.org/>).

> [!NOTE]
>
> **Under active development**
>
> Apertura is in the early stages of development, and some parts of the photometry workflow are not yet implemented. You will still need other applications, such as [Siril](<https://siril.org/>) and [AstroImageJ](<https://www.astro.louisville.edu/software/astroimagej/>), for image calibration, plate solving and aperture photometry. However, Apertura can already help you prepare for your observations, analyse your measurements and manage your photometric data. See [Getting started with Apertura](<https://h1ckstead.github.io/apertura/latest/getting-started.html>) to set up the application.

## What can Apertura help with?

**Camera characterization.** Understanding how your camera responds to light and how much noise it introduces is important for obtaining reliable photometric measurements. Apertura lets you measure your camera's gain, read noise, dark current, linearity and clipping limits from RAW images.

[![add-camera-measure-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-dark.webp#only-dark>) [![add-camera-measure-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-light.webp#only-light>)

**Managing photometric targets.** Selecting suitable comparison and check stars can be time-consuming, especially when you are just getting started. Apertura automates reference star evaluation and selection based on AAVSO recommendations. It also lets you manage comparison and check stars, keep multiple charts for the same target and export aperture lists for use in other photometry software.

[![Target profile](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-dark.webp#only-dark>) [![Target profile](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-light.webp#only-light>)

[![Reference stars](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-references-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-references-dark.webp#only-dark>) [![Reference stars](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-references-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-references-light.webp#only-light>)

**Photometric analysis.** Obtaining a magnitude is only part of photometry. It is equally important to understand how reliable that measurement is. Apertura analyses individual observations and time series using ensemble differential photometry (currently based on measurements imported from AstroImageJ), calculates magnitudes and their uncertainties, and provides detailed reports and plots to help you assess your results.

[![rz-cas-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-dark.webp#only-dark>) [![rz-cas-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-light.webp#only-light>)

**Managing observations.** As you continue observing, keeping track of measurements, results and notes across different nights and targets can become difficult. Apertura keeps everything together, making it easier to revisit previous observations, review your results and follow your targets over time.

**Reporting observations.** Sharing your measurements with the astronomical community is easier with Apertura as it helps you to prepare and export your variable-star observations in the format required by the AAVSO. You can also easily keep track of which observations have been reported.

[![aavso-export-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/aavso-export-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/aavso-export-dark.webp#only-dark>) [![aavso-export-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/aavso-export-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/aavso-export-light.webp#only-light>)

## Your data stays with you

Apertura is designed with privacy and data ownership in mind. There is no account to create, no usage tracking, no telemetry and no collection of usage statistics. Your scientific data is stored locally in a working directory of your choice. This includes camera profiles, photometric targets, reference charts, observations, analysis results and notes. You can inspect, copy and back up these files independently of Apertura. An internet connection is used for functionality such as retrieving astronomical catalogue information and checking for application updates. You can copy or synchronize your working directory between computers.

The public documentation website uses [GoatCounter](<https://www.goatcounter.com/privacy>) for cookie-free aggregate visitor and pageview statistics. It respects Do Not Track and Global Privacy Control browser preferences. This applies only to the website, not to the desktop application or its built-in documentation.

## Where to start

If you haven't installed Apertura yet, see [Download &amp; installation](<https://h1ckstead.github.io/apertura/latest/downloading-installing.html>). If you are opening Apertura for the first time, head straight to [Getting started with Apertura](<https://h1ckstead.github.io/apertura/latest/getting-started.html>).

The user guides will take you from the initial setup to your first completed observation. If you have already set up Apertura and prepared a measurement table, go straight to [Analyzing an observation](<https://h1ckstead.github.io/apertura/latest/analysis/analyzing-an-observation.html>).

If you are interested in the science behind your results, [Understanding the result](<https://h1ckstead.github.io/apertura/latest/analysis/understanding-the-result.html>) explains how Apertura selects reference stars, calculates magnitudes and uncertainties, and interprets its findings. You can also read about [camera parameters and how they are measured](<https://h1ckstead.github.io/apertura/latest/add-camera/understanding-camera-parameters.html>).

## Feedback and suggestions

Apertura is an independently developed application, and feedback from other observers is particularly valuable at this stage of its development. Whether you have encountered a problem, have a suggestion for a new feature or would like to share how Apertura could better fit your observing workflow, I would love to hear from you.

If you encounter a problem, select **Help → Report a Problem** and describe what happened. You can attach a support report saved using **Help → Save Support Report…**.

You can leave feedback, suggest features and report problems through the [Apertura issue tracker on GitHub](<https://github.com/h1ckstead/apertura/issues>).
