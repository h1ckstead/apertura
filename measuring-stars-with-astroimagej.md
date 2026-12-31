# Measuring stars with AstroImageJ

Now that your images are ready, it's time to measure the stars in them. In version 0.1, Apertura relies on [AstroImageJ](<https://astroimagej.com/>) for aperture photometry.

You don't need to select your final comparison and check stars or calculate magnitudes in AstroImageJ. All Apertura needs are the individual measurements of your target and potential reference stars in each exposure. It will take care of reference star selection, magnitude calculations and uncertainty estimation.

If you haven't used AstroImageJ before, its [user guide](<https://astroimagej.com/guides/aij/>) is a good place to familiarise yourself with the application.

## Opening your images

Open your calibrated, plate-solved FITS images as an image sequence using **File → Import → Image Sequence**.

![Importing an image sequence from the File menu in AstroImageJ](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-sequence.webp>)

Choose the `photometry` folder the script has created.

![Image sequence import settings in AstroImageJ](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-sequence-2.webp>)

## Configuring AstroImageJ

Before measuring your first observation, you will need to configure AstroImageJ to include the information Apertura needs in its measurement table. The good news is that you only need to do this once, as AstroImageJ remembers these settings for subsequent observations.

Open **Edit → Aperture Settings** from the image window and enable **List the following FITS keyword decimal values in measurements table**.

![AstroImageJ measurement settings for FITS header values](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-settings.webp>)

If you prepared your images using my [Siril preprocessing script](<https://h1ckstead.github.io/apertura/latest/preparing-images.html>), you can use the following list of column values to include additional information about your equipment, observing site and calibration:

```
JD_UTC,EXPTIME,ISOSPEED,FOCALLEN,APERTURE,OBSERVAT,SITELAT,SITELONG,SITEELEV,AIRMASS,CALMODE,CALVER
```

![FITS keywords selected for the AstroImageJ measurements table](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-settings-3.webp>)

Click **More Settings** and make sure the following options are selected:

- **Time Stamps (JD\_UTC, etc)**
- **World Coordinates (RA, DEC)**
- **Source Counts (Source-Sky)**
- **Source Peak (Peak)**
- **Sky Background (Sky/Pixel)**
- **N Source Pixels (N\_Src\_Pixels)**
- **N Sky Pixels (N\_Sky\_Pixels)**

![Additional photometry measurements to include in the results table](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-settings-4.webp>)

> [!NOTE]
>
> **Using other software**
>
> Make sure your prepared FITS images contain the original observation time (`DATE-OBS`), exposure duration (`EXPTIME`) and camera ISO (`ISOSPEED`), as well as a valid astrometric solution.
>
> AstroImageJ needs this information to produce the required `JD_UTC`, `EXPTIME` and `ISOSPEED` columns and determine the celestial coordinates of each measured star.
>
> The aperture measurement settings described in this guide are required regardless of which software you use to prepare your images. The additional FITS keywords in the list above provide useful but optional information about your equipment, observing site and calibration.

Save the settings.

## Placing apertures

One of the advantages of using Apertura is that you don't have to locate every reference star manually in AstroImageJ. You can export their coordinates directly from your target's reference chart.

Follow the instructions in [Exporting apertures](<https://h1ckstead.github.io/apertura/latest/managing-targets.html#exporting-apertures>) to prepare an aperture list for your observation.

In AstroImageJ's image window, select **File → Import Apertures from RA/Dec** and open the exported file. AstroImageJ will use the celestial coordinates to locate the stars in your image and place apertures.

![Importing the aperture list into AstroImageJ](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-apertures.webp>)

Your target will be labelled `T1`, while the remaining stars will be labelled `C1`, `C2` and so on. Apertura currently supports one target per observation.

[![Target and reference apertures marked on the star field](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-apertures-2.webp>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-apertures-2.webp>)

## Measuring stars

Open **Multi-Aperture Photometry** from the image toolbar

![Multi-Aperture Photometry tool in the AstroImageJ toolbar](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-apertures-5.webp>)

and enable the following options:

- **Place N imported apertures**
- **Use RA/Dec to locate aperture positions**

![Multi-aperture settings for locating stars by celestial coordinates](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-apertures-6.webp>)

Choose suitable aperture and sky-annulus radii for your images. Click **Place Apertures** and check that the apertures are correctly positioned. You want the source aperture to capture the light from the star without including too much surrounding sky or neighbouring stars. The appropriate aperture size will depend on your equipment, focus and observing conditions, so it is worth spending some time experimenting with your images.

Move your mouse over the image and press **Enter** or right-click to process the sequence. As AstroImageJ processes your images, it populates the **Measurements** table with the results from each exposure.

## Saving your measurements

Once AstroImageJ finishes measuring the image sequence, save the **Measurements** table using **File → Save As** in the table window. Apertura accepts `.tbl` and `.csv` files, so there is no need to convert or manually edit the table.

![AstroImageJ measurements table ready to save for analysis](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/aij-measurements.webp>)

> [!NOTE]
>
> **Required measurement table columns**
>
> Apertura expects one row per exposure and the following acquisition information:
>
> - `JD_UTC` — mid-exposure Julian Date in UTC.
> - `EXPTIME` — exposure duration in seconds.
> - `ISOSPEED` — camera ISO, which must be the same throughout the observation.
>
> The following columns are required for each star, with the corresponding aperture suffix (`_T1`, `_C1`, etc.):
>
> - `Source-Sky`
> - `Sky/Pixel`
> - `N_Src_Pixels`
> - `N_Sky_Pixels`
> - `Peak`
> - `RA`
> - `DEC`
>
> Equivalent numeric comparison aperture labels are also accepted. Column names are case-sensitive, and the required acquisition fields must contain valid values.
