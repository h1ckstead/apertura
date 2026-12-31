# Preparing images for photometry

> [!WARNING]
>
> Image calibration, green channel extraction and plate solving are not yet implemented in Apertura.

In the meantime, you can use the photometry preprocessing script I developed for [Siril](<https://siril.org/>). It automates image calibration, green channel extraction and plate solving, adds observing-site information and calculates airmass.

The script is available as a separate download and is intended as a temporary solution until image processing is implemented in Apertura. You can also use any other software to prepare your photometric images.

[Download Siril preprocessing script](<https://github.com/h1ckstead/apertura/releases/download/siril-v0.3.3/Siril-Photometry-Preprocessing.zip>)

## Setting up Siril

The photometry preprocessing script requires [Siril](<https://siril.org/>) 1.4.x and a local installation of Astrometry.net. Follow the [Siril instructions for setting up local Astrometry.net](<https://siril.readthedocs.io/en/stable/astrometry/platesolving.html#using-the-local-astrometry-net-solver>) and download the index files appropriate for your camera's field of view. Before using the script, make sure you can successfully plate-solve an image in Siril using the Astrometry.net solver.

Download and extract the ZIP archive into your custom Siril scripts directory. If you have not used custom scripts before, follow the [Siril guide to adding custom script folders](<https://siril.readthedocs.io/en/stable/scripts/Script-files.html#adding-custom-scripts-folders>).

Keep `observatories.yaml` and `photometry_targets.yaml` alongside the Python script, as these files contain your observing sites and target coordinates.

### Observing sites

Edit the included `observatories.yaml` file and add your observing locations using the following format:

```
# Latitude and longitude in decimal degrees.
# North and east are positive; south and west are negative.
# Altitude is in metres above sea level.
# Replace the example with your own observing location.

observatories:
  Greenwich:
    latitude: 51.4779
    longitude: 0.0000
    altitude_m: 46
```

### Photometric targets

Edit the included `photometry_targets.yaml` file to store the coordinates of the variable stars you observe.

```
# Example photometric targets.
# RA: hours, minutes, seconds (HH:MM:SS).
# Dec: signed degrees, arcminutes, arcseconds (±DD:MM:SS).
# Use J2000 coordinates.

targets:
  del Cep:
    ra: "22:29:10.27"
    dec: "+58:24:54.7"
  bet Per:
    ra: "03:08:10.13"
    dec: "+40:57:20.3"
```

Right ascension is expressed in hours, minutes and seconds, and declination in degrees, arcminutes and arcseconds. You can add as many targets as you need and select them from the dropdown when running the script.

## Organising your images

Organise your observation folders as follows:

```
Photometry/
    bet Per/
        2026-12-10/
            lights/
            darks/
            flats/
            biases/
```

Only the `lights` folder is mandatory. You can keep calibration frames with each observation or reuse frames from shared calibration folders. Naming the parent folder after your target allows the script to automatically identify the star and retrieve its coordinates from `photometry_targets.yaml`.

### Calibration library

If you already have master calibration frames, you can organise them into a reusable library:

```
Calibration Library/
    biases/
        master_bias_ISO400.fit
    darks/
        master_dark_ISO400_20s.fit
    flats/
        master_flat_200mm_f5p6_ISO400.fit
```

The script finds matching masters based on the acquisition settings of your images. You can also include the year in the filenames, for example `master_bias_ISO400_2026.fit`.

## Running the script

Open the photometry preprocessing script from the **Scripts** menu in Siril

![Photometry preprocessing script in the Siril Scripts menu](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/siril-script-location.webp>)

Select your observation folder (the folder containing `lights`). The script automatically detects dark, flat and bias frames in your observation folder. Alternatively, you can select shared calibration folders or specify your master calibration library.

Select your observing site. If the target was not identified automatically, select it from the dropdown or enter its coordinates manually. You can also leave the coordinates blank to perform blind plate solving. Focal length and pixel size are obtained from the image metadata.

![Observation folder and plate solving settings for photometry preprocessing in Siril](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/siril-script-window.webp>)

Click **Run photometry preprocessing**.

The script calibrates the images without debayering, extracts Combined green, plate-solves each image and adds observing-site and calibration information to the FITS headers. When target coordinates and suitable timing information are available, it also calculates airmass at mid-exposure.

The resulting FITS images are saved in the `photometry` folder within your observation directory. If the script reports plate-solving failures, resolve them before proceeding with aperture photometry.
