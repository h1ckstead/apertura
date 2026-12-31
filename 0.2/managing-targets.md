# Managing photometry targets

As your observing programme grows, you may find yourself following several variable stars with different variability periods and observing requirements. Apertura keeps information about each target, its reference charts and your personal notes together in one place.

## Target details

Double-click any target in **Mission Control** to open its details. Here you can find its coordinates, variability type, magnitude range, amplitude, colour index and period, where available. If you would like to learn more about the star, you can open its catalogue entry in SIMBAD directly from this window.

[![Delta Cephei target profile with catalogue information and reference charts](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-dark.webp#only-dark>) [![Delta Cephei target profile with catalogue information and reference charts](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-light.webp#only-light>)

Apertura also provides a suggested observing interval based on the AAVSO recommendations for different types of variable stars.[^/apertura/latest/managing-targets.html#aavso-cadence] For eclipsing binaries with sufficient catalogue data, Apertura can suggest how frequently to take measurements during the primary eclipse.

You can also keep a personal notebook for each target, for example, to record your preferred acquisition settings, interesting publications, finder charts or plans for future observations.

## Reference charts

You do not need to use the same AAVSO chart for every observation of a star. If you observe with different focal lengths, you may find it useful to keep several charts with different fields of view. Click **Add sequence** in the target details window to import or create another AAVSO chart, or to create a [custom sequence](<https://h1ckstead.github.io/apertura/latest/getting-started.html#creating-a-custom-sequence>). Select the one you use most often as the default.

When you import or add a chart, Apertura evaluates its reference stars and checks them against the Variable Star Index (VSX). Reference stars are divided into three groups:

- **Preferred** — eligible reference stars within 2.5 magnitudes of the target's catalogue magnitude range.
- **Reserve** — eligible reference stars outside this range, which may still be useful when there are few preferred references.
- **Non-eligible** — stars that do not meet the requirements for instrumental use.

### Assigning comparison and check stars manually

Apertura normally selects comparison and check stars automatically. However, you may need to use specific reference stars recommended for an observing campaign or maintain the same reference selection across several observations.

Click **Manage stars** to inspect the catalogue information, eligibility, warnings and reasons for exclusion of individual stars. The **Rank** column shows how well each star suits your target, with the most suitable stars ranking highest. For custom sequences, click **Edit sequence** instead, where you can also add or remove stars and rename the sequence.

[![Comparison and check stars in the reference sequence for Delta Cephei](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-ref-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-ref-dark.webp#only-dark>) [![Comparison and check stars in the reference sequence for Delta Cephei](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-ref-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-ref-light.webp#only-light>)

To help narrow down your selection, you can filter stars by eligibility, magnitude difference, colour difference, catalogue V uncertainty and angular distance from the target. Each star can be **Auto**, **Comparison**, **Check** or **Excluded**. You can also select several stars and assign them the same role using **Set as comparison**, **Set as check** or **Exclude**. You can assign as many or as few roles as you like. Apertura will never use excluded stars and fills in any missing roles from the **Auto** stars. If an observing campaign specifies both the comparison and check stars, assign them both. If you just don't trust a particular star, exclude it and let Apertura take care of everything else.

Click **Save changes** to use these assignments in subsequent analyses with this reference chart. Each chart can have its own reference selection. To return to automatic selection, select the stars, click **Clear role** and save your changes. Changing the saved roles does not affect previously completed observations.

## Configuring known blends

Depending on your focal length and image resolution, neighbouring stars may appear so close together that their light falls within the same photometric aperture. This makes the measured star appear brighter than it actually is. If you notice this in your images, you can double-click a reference star in the **Manage stars** window and record one of two types of blends:

- **Target blend** — the reference star contaminates the measurements of your target. Apertura excludes this star from aperture exports and can use its catalogue magnitude to estimate and correct the contaminating flux during analysis.
- **Reference blend** — the reference star itself is contaminated by another star and should not be used for photometry. You do not need to know the identity of the contaminating star. It is enough to recognise from your images that the reference cannot be measured reliably.

[![Configuring a nearby star that may affect the measured brightness of Delta Cephei](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-blend-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-blend-dark.webp#only-dark>) [![Configuring a nearby star that may affect the measured brightness of Delta Cephei](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-blend-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-blend-light.webp#only-light>)

Blend flags are saved with the reference chart, so you do not have to identify the same blends every time you observe the target.

## Exporting apertures

Apertura can save you the time of locating and placing apertures on individual reference stars in your photometry software or help with studying the field. Click **Export apertures** and choose between AstroImageJ apertures (`.txt`) and Siril annotations (`.csv`).

You can export stars from the entire reference sequence or limit the selection to a plate-solved FITS image. The latter is particularly useful when your image covers only part of the chart. You can also specify a border margin to avoid including stars too close to the edges of the image.

Depending on the number of reference stars available, you can choose one of the following selection modes:

- **Preferred references** — a good starting point for most observations.
- **Balanced subset** — useful in dense star fields where measuring every suitable reference star may be impractical. Apertura selects a smaller group of stars distributed across the field and magnitude range. You can specify the maximum number of references and allow Apertura to include reserve stars if needed.
- **All eligible references** — useful when you have relatively few reference stars available.
- **Custom** — allows you to select individual stars yourself.

The export list shows the roles you have assigned, and excluded stars are never exported.

[![Reference stars and their roles in an aperture list for AstroImageJ](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-export-ap-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-export-ap-dark.webp#only-dark>) [![Reference stars and their roles in an aperture list for AstroImageJ](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-export-ap-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-export-ap-light.webp#only-light>)

Once you have exported the aperture list, see [Measuring stars with AstroImageJ](<https://h1ckstead.github.io/apertura/latest/measuring-stars-with-astroimagej.html>) for the next steps.

[^/apertura/latest/managing-targets.html#aavso-cadence]: AAVSO, [Suggested Observing Cadences for Variable Star Types](<https://archive.aavso.org/suggested-observing-cadences-variable-star-types>).
