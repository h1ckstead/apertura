# Analysing an observation

Once you have prepared your images and performed aperture photometry in AstroImageJ, you are ready to analyse your observation in Apertura. If you still need to prepare your measurement table, see [Measuring stars with AstroImageJ](<https://h1ckstead.github.io/apertura/latest/measuring-stars-with-astroimagej.html>).

## Load your measurements

Open the **Analyser** tab, click **Load AIJ measurements** and select the measurement table exported from AstroImageJ. Apertura will try to identify your target using its coordinates and select the corresponding default reference chart and camera profile.

[![Analysis workspace before loading an AstroImageJ measurements table](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-empty-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-empty-dark.webp#only-dark>) [![Analysis workspace before loading an AstroImageJ measurements table](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-empty-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-empty-light.webp#only-light>)

If you used a different camera or reference chart for this observation, click the pencil icon to change your analysis setup. Make sure that the selected camera profile contains detector properties for the ISO and green mode you used during acquisition.

[![Camera profile and acquisition settings for the imported measurements](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/measurements-config-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/measurements-config-dark.webp#only-dark>) [![Camera profile and acquisition settings for the imported measurements](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/measurements-config-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/measurements-config-light.webp#only-light>)

Apertura uses the imported fluxes, peak values, sky positions and observation times together with your camera profile and reference chart to analyse the observation.

## Configure your analysis

### Choosing an observation mode

Depending on what you observed, you can choose between two measurement modes:

- **Single observation** — useful when the brightness of your target is not expected to change significantly during the observing session. Apertura combines all retained exposures into a single magnitude measurement.
- **Time series** — useful when you want to follow changes in brightness throughout the session, for example, during an eclipse of a binary star. Each measurement uses one exposure or a group of consecutive exposures.

An **exposure** is one camera image; a **measurement** is one magnitude in the resulting observation or light curve. You can choose a different mode each time you observe the same star.

### Time-series binning

When analysing a time series, use the **Bin** field to choose the maximum number of consecutive retained exposures to combine into one measurement.

[![Combining exposures into individual measurements in a time series](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/time-series-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/time-series-dark.webp#only-dark>) [![Combining exposures into individual measurements in a time series](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/time-series-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/time-series-light.webp#only-light>)

The default is **1**, meaning one exposure per measurement. This suits a typical DSLR time series where an intervalometer triggers one exposure every few minutes.

[![Grouping individual exposures for a single observation or a time series](<https://h1ckstead.github.io/apertura/latest/assets/images/observation-mode-and-binning-dark.svg#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/observation-mode-and-binning-dark.svg>) [![Grouping individual exposures for a single observation or a time series](<https://h1ckstead.github.io/apertura/latest/assets/images/observation-mode-and-binning-light.svg#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/observation-mode-and-binning-light.svg>)

Larger bin sizes are particularly useful when taking short bursts of exposures at regular intervals—for example, three exposures every 15 minutes, combined into one measurement per burst. Combining several exposures can reduce measurement scatter, but keep in mind that larger bins may also hide rapid changes in brightness.

> [!NOTE]
>
> **Info**
>
> For bin sizes greater than one, Apertura separates long observing breaks when a gap exceeds **five times the typical exposure interval**. At the end of each observing segment, a shorter incomplete bin is kept only if it contains at least **50% of the configured bin size**. Apertura detects observing breaks from timestamps, not from labels identifying a burst. A short or irregular series may therefore yield fewer points than the exposure count divided by bin size would suggest.

### Choosing reference stars

By default, Apertura selects comparison and check stars automatically. If you have assigned roles to the stars in your reference chart, Apertura uses them instead. If you would like a different reference selection for this observation, click **Star roles…**, change the roles and choose how to apply them:

- **Use for this analysis only** — useful when you need a different set of references for a particular observation without changing the saved roles.
- **Save permanently to sequence** — saves your selection for this and subsequent observations with the same reference chart.
- **Use automatic selection** — lets Apertura select references automatically for this observation without changing the saved roles.

To restore automatic selection permanently, clear all assigned roles and click **Clear saved sequence roles**. Regardless of how you select your reference stars, their measurements must meet the same scientific eligibility requirements.

### Observing conditions and notes

You can include information about the observing conditions and keep notes about your session by clicking **Add conditions &amp; notes**. Perhaps you encountered some clouds or haze, your target was low on the horizon, or you were observing under a bright sky due to light pollution, moonlight, twilight or aurora. The selected observing conditions will automatically be included in your AAVSO report, providing additional context for anyone using your measurements. You can also keep personal notes about tracking problems, changes in focus or your acquisition setup, or anything else worth remembering about the session. If you want to include your notes in the AAVSO report, click **Copy observation notes** when preparing your report. You can also edit the copied notes or enter your own comment before exporting.

[![Observing conditions and notes for the report](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/conditions-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/conditions-dark.webp#only-dark>) [![Observing conditions and notes for the report](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/conditions-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/conditions-light.webp#only-light>)

Conditions and notes are optional and have no effect on the calculated magnitudes.

## Run the analysis

Click **Analyse** to start photometry. Apertura will evaluate your measurements, establish the comparison ensemble and independent check stars, calculate the magnitude of your target and prepare a photometry report.

Depending on your data, Apertura may occasionally need your help before it can continue.

### Identifying unknown stars

Apertura uses the coordinates of the stars measured in AstroImageJ to identify them in your reference chart. Sometimes it may not be able to identify a star confidently and will ask you to help.

[![Matching an unidentified reference star to its catalogue entry](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/unmatched-ref-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/unmatched-ref-dark.webp#only-dark>) [![Matching an unidentified reference star to its catalogue entry](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/unmatched-ref-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/unmatched-ref-light.webp#only-light>)

Use the aperture label (for example, `C7`) to locate the star in AstroImageJ. Apertura will suggest nearby catalogue stars to help you identify it. Once you have identified the star, enter its AUID in the **Star ID** field and click **Resolve**. Remember that the magnitude labels on an AAVSO chart are not unique star identifiers. If you cannot confidently identify a star, simply skip it. It is better to work with fewer reference stars than to use the wrong ones.

Click **Continue analysis** when you are ready.

### Blend review

Depending on your equipment and the density of the star field, some stars may appear so close together that their light falls within the same photometric aperture. This is known as blending and can make a star appear brighter than it really is.[^/apertura/latest/analysis/analyzing-an-observation.html#aavso-blends] If Apertura detects a potential blend, it will ask you to review it. Take a look at your science images in AstroImageJ to determine whether the suspected blend is actually present.

[![Review of a possible blend with a nearby star](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/blend-review-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/blend-review-dark.webp#only-dark>) [![Review of a possible blend with a nearby star](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/blend-review-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/blend-review-light.webp#only-light>)

If a reference star is contaminated, you can exclude it from the analysis. If your target is affected, Apertura may be able to correct its measured brightness by estimating and subtracting the light contributed by the neighbouring star. Keep in mind that this correction assumes that all of the neighbouring star's light falls within the target aperture. If the stars are only partially blended, the correction may not be appropriate. If you regularly observe the same field with the same equipment, select **Remember for this chart** to save your decision for future observations. Otherwise, your decision applies to this observation only. You can also [configure known blends](<https://h1ckstead.github.io/apertura/latest/managing-targets.html#configuring-known-blends>) when preparing your reference chart.

> [!WARNING]
>
> **Limitations of blend detection**
>
> Apertura can only screen the neighbours represented in its available catalogue data. An uncatalogued contaminant may go unnoticed. The correction also does not fit the stars' point-spread functions (PSFs): it assumes that all predicted light from each approved contaminant enters the target aperture. Always check the original images to make sure this assumption is reasonable for your observation.

For more information about how Apertura evaluates measurements, identifies stars and corrects blends, see [Measurement eligibility](<https://h1ckstead.github.io/apertura/latest/analysis/measurement-eligibility.html>).

## Analysis results

When the analysis is complete, Apertura will display the photometry report alongside plots of your target and check stars. The compact report gives you an overview of the result and highlights anything that may require your attention. It is worth taking a moment to look at the check stars as well as the target. Their behaviour can help you distinguish genuine changes in your target's brightness from variations introduced by your observing conditions or equipment.

[![Photometric results with target and check star plots](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-short-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-short-dark.webp#only-dark>) [![Photometric results with target and check star plots](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-short-dark-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-short-dark-light.webp#only-light>)

Click **See full report** if you would like to take a closer look at the measurements, selected reference stars and other details of the analysis. [Understanding the result](<https://h1ckstead.github.io/apertura/latest/analysis/understanding-the-result.html>) explains the scientific evidence in the report in more detail.

If Apertura flags an observation for review, you must accept it before reporting it to the AAVSO. Read through the findings and decide whether to accept or reject the observation.

[![Detailed photometry report with findings for review](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-full-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-full-dark.webp#only-dark>) [![Detailed photometry report with findings for review](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-full-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/analysis/analysis-full-light.webp#only-light>)

Your completed analysis is saved automatically and can be accessed later from [**My Observations**](<https://h1ckstead.github.io/apertura/latest/managing-observations.html>), together with its original measurements, report, plots and notes. As your collection of observations grows, you can follow how the brightness of your targets changes over time, compare measurements from different nights and build long-term light curves.

Use **Export** to save a copy of the photometry report or measurement CSV. The print and export buttons above the plots let you print or save them.

If you want to submit your measurements to the AAVSO, continue with [Reporting observations](<https://h1ckstead.github.io/apertura/latest/reporting-observations.html>).

[^/apertura/latest/analysis/analyzing-an-observation.html#aavso-linearity]: AAVSO, *Guide to CCD/CMOS Photometry with Monochrome Cameras*, Version 1.0 (July 2022), §3.3.5, "Saturation," pp. 37–38; InfoBox 3-B, "How to determine the linearity and saturation limits of your camera," p. 39. [PDF](<https://aavso.org/wp-content/uploads/2026/07/CCD-CMOS-English.pdf>)

[^/apertura/latest/analysis/analyzing-an-observation.html#aavso-blends]: AAVSO, *The AAVSO DSLR Observing Manual*, Version 1.4 (2016), §5.5.3, "Background star blending." [PDF](<https://aavso.org/wp-content/uploads/2026/07/DSLR-English-1.4.pdf>)
