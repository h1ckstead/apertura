# Getting started with Apertura

> [!NOTE]
>
> **Info**
>
> If you are new to photometry, the [AAVSO DSLR Observing Manual](<https://aavso.org/wp-content/uploads/2026/07/DSLR-English-1.4.pdf>) is a useful guide to choosing equipment, acquiring images and making variable-star measurements.

## Set up your working directory

When you first open Apertura, you will find yourself in **Mission Control**, where you can manage your photometric targets, camera profiles and reporting profiles.

[![Mission Control before targets and camera profiles have been added](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/mc-empty-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/mc-empty-dark.webp#only-dark>) [![Mission Control before targets and camera profiles have been added](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/mc-empty-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/mc-empty-light.webp#only-light>)

Click **Choose working directory** and select a folder where you want Apertura to store your data. This folder will contain your targets, reference charts, camera profiles, observations, analysis results and notes. The data remains private and in your control. You can change your working directory at any time or select an existing one to access previously saved data.

> [!TIP]
>
> To back up your data or transfer it to another computer, copy the entire working directory. You can also keep your working directory in a cloud service such as Dropbox and keep your data synced between computers.

## Add photometric targets

Once you have set up your working directory, you can start building your own collection of variable stars to observe. The AAVSO has already narrowed the universe of stars down to a useful selection of reference stars for your target. Apertura narrows this selection further by excluding stars prohibited for instrumental use, helping you find the stars best suited to your observations. You can benefit from this even if you have no intention of reporting your measurements to the AAVSO.

> [!TIP]
>
> **Don't know what to observe?**
>
> For a few ideas, take a look at Sky &amp; Telescope's [The Top 12 Naked-Eye Variable Stars](<https://skyandtelescope.org/stargazing-and-observing/celestial-objects-to-watch/the-top-12-naked-eye-variable-stars/>). You can find more information on choosing suitable targets in the AAVSO guides: [Your First Observing Target](<https://aavso.org/your-first-observing-target>) and [Creating a Target List](<https://aavso.org/creating-a-target-list>). You can create charts for your selected targets using the [AAVSO's Variable Star Plotter (VSP)](<https://apps.aavso.org/vsp>).

To add a new target in Apertura, click **Add target** and choose one of the following options:

- **Import AAVSO chart(s)** — import charts you have already created with VSP.
- **Create AAVSO chart** — find your target and let Apertura create the AAVSO chart for you.
- **Create custom sequence** — if the AAVSO has no sequence for your target, build your own from catalogue photometry.

[![Options for adding a variable star and its reference sequence](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-target-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-target-dark.webp#only-dark>) [![Options for adding a variable star and its reference sequence](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-target-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-target-light.webp#only-light>)

You can keep several charts for the same star, which is particularly useful if you observe with different lenses or telescopes.

### Importing AAVSO charts

Enter the chart IDs and wait for the importer to finish.

[![Importing reference charts by AAVSO chart ID](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/aavso-target-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/aavso-target-dark.webp#only-dark>) [![Importing reference charts by AAVSO chart ID](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/aavso-target-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/aavso-target-light.webp#only-light>)

It will retrieve catalogue information for your target and its photometry table, filter out unsuitable reference stars so you don't have to hand-pick the comparison ensemble.

### Creating an AAVSO chart

Type in the star's name, a catalogue identifier like `HIP 106583` or its J2000 coordinates (`21:42:43 +43:35:10` or `325.6792 43.5861` both work). If several stars match your search, pick the one you're after.

[![Target search for a new AAVSO chart](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/create-chart-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/create-chart-dark.webp#only-dark>) [![Target search for a new AAVSO chart](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/create-chart-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/create-chart-light.webp#only-light>)

Then choose the field of view, either in arcminutes or as one of the familiar AAVSO chart scales, set the magnitude limit and you're done. Apertura will request chart creation on your behalf and, just like in the **Import AAVSO chart(s)** option, will filter out unsuitable reference stars.

### Creating a custom sequence

This option is suitable for targets without an AAVSO sequence. Find your target the same way as above, choose a photometric catalogue (Hipparcos, APASS DR10 or Gaia DR3 GSPC) and assemble your own reference sequence from the suitable stars. Apertura filters out known variables and ranks candidates based on colour and magnitude similarity to your target and takes catalogue uncertainty into account.

[![Catalogue stars and the selected custom reference sequence](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/custom-seq-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/custom-seq-dark.webp#only-dark>) [![Catalogue stars and the selected custom reference sequence](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/custom-seq-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/custom-seq-light.webp#only-light>)

You can learn more about reference charts, blend flags and aperture exports in [Managing photometry targets](<https://h1ckstead.github.io/apertura/latest/managing-targets.html>).

## Add camera profile

Before you can analyse your first observation, Apertura needs to know how your camera responds to light and how much noise it introduces into your measurements.

To get started, click **Add** under **Camera profiles** and follow the wizard instructions. You can measure your camera from RAW files, capture the frames directly from a connected camera (currently only [Canon cameras](<https://h1ckstead.github.io/apertura/latest/add-camera/supported-cameras.html>) are supported) or enter parameters you already know. If you observe with several cameras, you can create a profile for each of them and choose which one is used by default in Analysis.

[![Camera profiles in Mission Control](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/cameras-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/cameras-dark.webp#only-dark>) [![Camera profiles in Mission Control](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/cameras-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/cameras-light.webp#only-light>)

More detailed information is available in [Camera setup](<https://h1ckstead.github.io/apertura/latest/add-camera/camera-setup.html>).

## Reporting profiles

If you plan to submit your observations to the AAVSO, add a reporting profile by clicking **Add** under **Reporting profiles** and entering your registered AAVSO observer code. If you do not have an observer code yet, follow the [AAVSO registration guide](<https://aavso.org/register-as-an-observer/>) to obtain one. You can configure multiple reporting profiles and select one as the default. Reporting profiles are optional and are only needed when exporting observations for submission.

[![Add reporting profile](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-reporting-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-reporting-dark.webp#only-dark>) [![Add reporting profile](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-reporting-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/setting-up/add-reporting-light.webp#only-light>)

Once you have added a target and a camera, you are ready to work with your first observation. If you are still preparing your measurements, see [Measuring stars with AstroImageJ](<https://h1ckstead.github.io/apertura/latest/measuring-stars-with-astroimagej.html>). If you already have a measurement table, go straight to [Analysing an observation](<https://h1ckstead.github.io/apertura/latest/analysis/analyzing-an-observation.html>).
