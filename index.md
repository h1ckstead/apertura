# Apertura Explore variable stars

## Download

Apertura is a desktop application for astronomical photometry, designed primarily for amateur astronomers observing variable stars with DSLR and mirrorless cameras. It brings camera characterisation, differential photometry, measurement quality assessment and AAVSO reporting into a single application.

[Windows Installer](<https://github.com/h1ckstead/apertura/releases/download/v0.2.0/Apertura-0.2.0-Installer.zip>)

Windows 10 (22H2) or later  
64-bit (x64)

[Windows Portable](<https://github.com/h1ckstead/apertura/releases/download/v0.2.0/Apertura-0.2.0-Portable.zip>)

Windows 10 (22H2) or later  
64-bit (x64)

[Download for macOS](<https://github.com/h1ckstead/apertura/releases/download/v0.2.0/Apertura-0.2.0.dmg>)

macOS 12.3 or later  
Intel &amp; Apple silicon

[Installation instructions](<https://h1ckstead.github.io/apertura/latest/downloading-installing.html>) | [Earlier versions](<https://github.com/h1ckstead/apertura/releases>)

[![Light curve of the eclipsing binary RZ Cassiopeiae during its primary eclipse, measured with a Canon EOS 6D and analysed in Apertura](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-dark.webp#only-dark>) [![Light curve of the eclipsing binary RZ Cassiopeiae during its primary eclipse, measured with a Canon EOS 6D and analysed in Apertura](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-light.webp#only-light>)

Primary eclipse of RZ Cassiopeiae observed with Canon 6D

## From astrophotography to photometry

If you already enjoy astrophotography, you may have everything you need to start observing variable stars. Many bright variables can be studied with a DSLR or mirrorless camera and a photographic lens, without a telescope.

The light curve above shows what you can observe in a single evening. As one star in RZ Cassiopeiae passes in front of the other, the pair grows fainter and then brightens again. By measuring the brightness of the pair in each exposure, you can trace the eclipse from your own photographs.

You can also contribute your measurements to the [American Association of Variable Star Observers (AAVSO)](<https://aavso.org/>) or the [British Astronomical Association (BAA)](<https://britastro.org/>), where other observers and researchers can use them alongside observations made around the world.

Photometry has a fairly steep learning curve. Beyond photographing and processing astronomical images, you need to understand how your camera behaves, choose suitable reference stars and learn how to assess the quality of your measurements. I developed Apertura to make these aspects of photometry easier without hiding the science behind them. Its photometric workflow is guided by the recommendations of the AAVSO.

> [!NOTE]
>
> **Under active development**
>
> Apertura is in the early stages of development, and some parts of the photometry workflow are not yet implemented. You will still need other applications, such as [Siril](<https://siril.org/>) and [AstroImageJ](<https://www.astro.louisville.edu/software/astroimagej/>), for image calibration, plate solving and aperture photometry. However, Apertura can already help you prepare for your observations, analyse your measurements and manage your photometric data. See [Getting started with Apertura](<https://h1ckstead.github.io/apertura/latest/getting-started.html>) to set up the application.

## What can Apertura help with?

### Camera characterisation

Measuring your camera's characteristics is an important part of preparing for photometry, but it can also be one of the more laborious. If you have a [supported Canon camera](<https://h1ckstead.github.io/apertura/latest/add-camera/supported-cameras.html>), Apertura can automatically capture all the images needed to measure your camera's characteristics. Alternatively, you can [capture the images yourself](<https://h1ckstead.github.io/apertura/latest/add-camera/measure-your-camera.html#taking-the-frames-yourself>) and let Apertura measure them. Once measured, these characteristics are saved in your camera profile and used in subsequent observations to flag measurements above the linearity limit and to calculate uncertainties.

[![Apertura capturing a response series with live plots of green response and camera temperature](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-dark.webp#only-dark>) [![Apertura capturing a response series with live plots of green response and camera temperature](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/cc-series-light.webp#only-light>)

### Managing photometric targets

Apertura lets you keep track of the variable stars you observe, their properties, reference charts and your personal notes. You can create or import multiple AAVSO charts for the same target or build your own reference sequence if one isn't available.

[![Delta Cephei target profile with catalogue information and reference charts](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-dark.webp#only-dark>) [![Delta Cephei target profile with catalogue information and reference charts](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-light.webp#only-light>)

Selecting suitable comparison and check stars can be time-consuming, especially when you're just getting started. Apertura automates reference star evaluation and selection based on AAVSO recommendations. You can also choose your own comparison and check stars and export aperture lists for use in AstroImageJ.

[![Comparison and check stars in the reference sequence for Delta Cephei](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-ref-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-ref-dark.webp#only-dark>) [![Comparison and check stars in the reference sequence for Delta Cephei](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-ref-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-ref-light.webp#only-light>)

### Photometric analysis

Apertura analyses individual observations and time series using ensemble differential photometry (currently based on measurements imported from [AstroImageJ](<https://astroimagej.com/>)), calculates magnitudes and their uncertainties, and provides detailed reports and plots to help you assess your results.

[![Light curve of the eclipsing binary RZ Cassiopeiae during its primary eclipse, measured with a Canon EOS 6D and analysed in Apertura](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-dark.webp#only-dark>) [![Light curve of the eclipsing binary RZ Cassiopeiae during its primary eclipse, measured with a Canon EOS 6D and analysed in Apertura](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/rz-cas-light.webp#only-light>)

### Managing observations

As you continue observing, keeping track of measurements, results and notes across different nights and targets can become difficult. Apertura keeps everything together, making it easier to revisit previous observations, review your results and follow your targets over time, alongside historical photometry imported from the AAVSO and BAA.

[![Light curve comparing the observer’s measurements with historical photometry](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/obs-imported-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/obs-imported-dark.webp#only-dark>) [![Light curve comparing the observer’s measurements with historical photometry](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/obs-imported-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/obs-imported-light.webp#only-light>)

### Reporting observations

Sharing your measurements with the astronomical community is easier with Apertura as it helps you to prepare and export your variable-star observations in the format required by the AAVSO. It includes the conditions you reported, comparison ensemble used and any custom comments you wish to add. You can also easily keep track of which observations have been reported.

[![Preview of an AAVSO Extended Format report before export](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/aavso-export-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/aavso-export-dark.webp#only-dark>) [![Preview of an AAVSO Extended Format report before export](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/aavso-export-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/my-observations/aavso-export-light.webp#only-light>)

## Your data stays with you

Apertura is designed with privacy and data ownership in mind. There is no account to create, no usage tracking, no telemetry and no collection of usage statistics. Your scientific data is stored locally in a working directory of your choice. This includes camera profiles, photometric targets, reference charts, observations, analysis results and notes. You can inspect, copy and back up these files independently of Apertura. An internet connection is used for functionality such as retrieving astronomical catalogue information and checking for application updates. You can copy or synchronise your working directory between computers.

> [!NOTE]
>
> **Info**
>
> This public documentation website uses [GoatCounter](<https://www.goatcounter.com/privacy>) for cookie-free aggregate visitor and pageview statistics. It respects Do Not Track and Global Privacy Control browser preferences.

## Where to start

If you haven't installed Apertura yet, see [Download &amp; installation](<https://h1ckstead.github.io/apertura/latest/downloading-installing.html>). If you are opening Apertura for the first time, head straight to [Getting started with Apertura](<https://h1ckstead.github.io/apertura/latest/getting-started.html>).

The user guides will take you from the initial setup to your first completed observation. If you have already set up Apertura and prepared a measurement table, go straight to [Analysing an observation](<https://h1ckstead.github.io/apertura/latest/analysis/analyzing-an-observation.html>).

If you are interested in the science behind your results, [Understanding the result](<https://h1ckstead.github.io/apertura/latest/analysis/understanding-the-result.html>) explains how Apertura selects reference stars, calculates magnitudes and uncertainties, and interprets its findings. You can also read about [camera parameters and how they are measured](<https://h1ckstead.github.io/apertura/latest/add-camera/understanding-camera-parameters.html>).

## Feedback and suggestions

Apertura is an independently developed application, and feedback from other observers is particularly valuable at this stage of its development. Whether you have encountered a problem, have a suggestion for a new feature or would like to share how Apertura could better fit your observing workflow, I would love to hear from you. You can leave feedback, suggest features and report problems through the [Apertura issue tracker on GitHub](<https://github.com/h1ckstead/apertura/issues>).

If you encounter a problem, select **Help → Report a Problem** and describe what happened. You can attach a support report saved using **Help → Save Support Report…**.
