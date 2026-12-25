# Managing photometry targets

As your observing program grows, you may find yourself following several variable stars with different variability periods and observing requirements. Apertura keeps information about each target, its reference charts and your personal notes together in one place.

## Target details

Double-click any target in **Mission Control** to open its details. Here you can find its coordinates, variability type, magnitude range, amplitude, colour index and period, where available. If you would like to learn more about the star, you can open its catalogue entry in SIMBAD directly from this window.

[![del-cep-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-dark.webp#only-dark>) [![del-cep-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-light.webp#only-light>)

Apertura also provides a suggested observing interval based on the AAVSO recommendations for different types of variable stars.[^/apertura/latest/managing-targets.html#aavso-cadence] For eclipsing binaries with sufficient catalogue data, Apertura can suggest how frequently to take measurements during the primary eclipse.

You can also keep a personal notebook for each target, for example, to record your preferred acquisition settings, interesting publications, finder charts or plans for future observations.

## Reference charts

You do not need to use the same AAVSO chart for every observation of a star. If you observe with different focal lengths, you may find it useful to keep several charts with different fields of view. You can add more charts from the target details window and select the one you use most often as the default.

When you import a chart, Apertura evaluates its reference stars and checks them against the Variable Star Index (VSX). Reference stars are divided into three groups:

- **Preferred** — eligible reference stars within 2.5 magnitudes of the target's catalogue magnitude range.
- **Reserve** — eligible reference stars outside this range, which may still be useful when there are few preferred references.
- **Non-eligible** — stars that do not meet the requirements for use as either comp or check stars.

Click **View stars** to inspect the catalogue information, eligibility, warnings and reasons for exclusion of individual stars.

## Configuring known blends

Depending on your focal length and image resolution, neighbouring stars may appear so close together that their light falls within the same photometric aperture. This makes the measured star appear brighter than it actually is. If you notice this in your images, you can double-click a reference star in the **View stars** window and record one of two types of blends:

- **Target blend** — the reference star contaminates the measurements of your target. Apertura excludes this star from aperture exports and can use its catalogue magnitude to estimate and correct the contaminating flux during analysis.
- **Reference blend** — the reference star itself is contaminated by another star and should not be used for photometry. You do not need to know the identity of the contaminating star. It is enough to recognize from your images that the reference cannot be measured reliably.

[![del-cep-blend-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-blend-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-blend-dark.webp#only-dark>) [![del-cep-blend-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-blend-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-blend-light.webp#only-light>)

Blend flags are saved with the reference chart, so you do not have to identify the same blends every time you observe the target.

## Exporting apertures

Apertura can save you the time of locating and placing apertures on individual reference stars in your photometry software or help with studying the field. Click **Export apertures** and choose between AstroImageJ apertures (`.txt`) and Siril annotations (`.csv`).

You can export stars from the entire reference chart or limit the selection to a plate-solved FITS image. The latter is particularly useful when your image covers only part of the chart. You can also specify a border margin to avoid including stars too close to the edges of the image.

Depending on the number of reference stars available, you can choose one of the following selection modes:

- **Preferred references** — a good starting point for most observations.
- **Balanced subset** — useful in dense star fields where measuring every suitable reference star may be impractical. Apertura selects a smaller group of stars distributed across the field and magnitude range. You can specify the maximum number of references and allow Apertura to include reserve stars if needed.
- **All eligible references** — useful when you have relatively few reference stars available.
- **Custom** — allows you to select individual stars yourself.

[![del-cep-export-ap-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-export-ap-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-export-ap-dark.webp#only-dark>) [![del-cep-export-ap-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-export-ap-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/targets/del-cep-export-ap-light.webp#only-light>)

Once you have exported the aperture list, see [Measuring stars with AstroImageJ](<https://h1ckstead.github.io/apertura/latest/measuring-stars-with-astroimagej.html>) for the next steps.

[^/apertura/latest/managing-targets.html#aavso-cadence]: AAVSO, [Suggested Observing Cadences for Variable Star Types](<https://archive.aavso.org/suggested-observing-cadences-variable-star-types>).
