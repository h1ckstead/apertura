# Getting started with Apertura

If you are new to photometry, the [AAVSO DSLR Observing Manual](<https://aavso.org/wp-content/uploads/2026/07/DSLR-English-1.4.pdf>) is a useful guide to choosing equipment, acquiring images and making variable-star measurements.

## Set up your working directory

When you first open Apertura, you will find yourself in **Mission Control**, where you can manage your photometric targets, camera profiles and reporting profiles.

[![mc-empty-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/mc-empty-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/mc-empty-dark.webp#only-dark>) [![mc-empty-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/mc-empty-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/mc-empty-light.webp#only-light>)

Click **Choose working directory** and select a folder where you want Apertura to store your data. This folder will contain your targets, reference charts, camera profiles, observations, analysis results and notes. The data remains private and in your control. You can change your working directory at any time or select an existing one to access previously saved data.

> [!TIP]
>
> To back up your data or transfer it to another computer, copy the entire working directory. You can also keep working directory in a cloud service such as dropbox and keep your data synced between computers.

## Add photometric targets

Once you have set up your working directory, you can start building your own collection of variable stars to observe. The AAVSO has already narrowed the universe of stars down to a useful selection of reference stars for your target. Apertura narrows this selection further, helping you find the stars best suited to your observations. You can benefit from this even if you have no intention of reporting your measurements to the AAVSO.

You can keep several charts for the same star, which is particularly useful if you observe with different lenses or telescopes.

> [!TIP]
>
> **Don't know what to observe?**
>
> You can find more information on choosing suitable targets in the AAVSO guides: [Your First Observing Target](<https://aavso.org/your-first-observing-target>) and [Creating a Target List](<https://aavso.org/creating-a-target-list>). You can create charts for your selected targets using the [AAVSO's Variable Star Plotter (VSP)](<https://apps.aavso.org/vsp>).

To add a new target in Apertura, select **Add target → From AAVSO chart(s)**.

[![add-target-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-target-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-target-dark.webp#only-dark>) [![add-target-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-target-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-target-light.webp#only-light>)

Enter the chart IDs and wait for the importer to finish. [![aavso-target-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/aavso-target-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/aavso-target-dark.webp#only-dark>) [![aavso-target-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/aavso-target-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/aavso-target-light.webp#only-light>)

It will retrieve catalogue information for your target and its photometry table, filter out unsuitable reference stars so you don't have to hand-pick the comparison ensemble. You can learn more about reference charts, blend flags and aperture exports in [Managing photometry targets](<https://h1ckstead.github.io/apertura/latest/managing-targets.html>).

## Add camera profile

Before you can analyse your first observation, Apertura needs to know how your camera responds to light and how much noise it introduces into your measurements. You generally need to characterize your camera once for the ISO settings you use for photometry, and you can return to your camera profile whenever you need to add another ISO or update existing measurements.

To get started, click **Add** under **Camera profiles** and follow the wizard instructions. More detailed information is available here: [Camera setup](<https://h1ckstead.github.io/apertura/latest/add-camera/camera-setup.html>)

[![profiles-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/profiles-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/profiles-dark.webp#only-dark>) [![profiles-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/profiles-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/profiles-light.webp#only-light>)

If you observe with several cameras, you can create a profile for each of them and choose which one to use by default.

## Reporting profiles

If you plan to submit your observations to the AAVSO, add a reporting profile by clicking **Add** under **Reporting profiles** and entering your registered AAVSO observer code. If you do not have an observer code yet, follow the [AAVSO registration guide](<https://aavso.org/register-as-an-observer/>) to obtain one. You can configure multiple reporting profiles and select one as the default. Reporting profiles are optional and are only needed when exporting observations for submission.

[![Add reporting profile](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-reporting-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-reporting-dark.webp#only-dark>) [![Add reporting profile](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-reporting-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-reporting-light.webp#only-light>)

Once you have added a target and a camera, you are ready to work with your first observation. If you are still preparing your measurements, see [Measuring stars with AstroImageJ](<https://h1ckstead.github.io/apertura/latest/measuring-stars-with-astroimagej.html>). If you already have a measurement table, go straight to [Analyzing an observation](<https://h1ckstead.github.io/apertura/latest/analysis/analyzing-an-observation.html>).
