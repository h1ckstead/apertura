# Adding a camera

Before you can analyse your first observation, Apertura needs to know how your camera responds to light and how much noise it introduces into your measurements.

In **Mission Control**, click **Add** under **Camera profiles**, enter a name for your camera and choose one of the two setup methods:

- **Measure from files** — let Apertura characterize your camera from RAW images.
- **Enter measured values manually** — configure your camera using parameters you already know.

You do not need to characterize every ISO setting your camera supports. Start with the ones you use for photometry and add more later if you need them.

## Measuring from files

Follow the instructions in [How to measure your camera](<https://h1ckstead.github.io/apertura/latest/add-camera/measure-your-camera.html>) to prepare your characterization frames. You can measure all the required camera parameters or just the ones you do not already know.

Select **Measure from files** and click **Next**.

[![add-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-dark.webp#only-dark>) [![add-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-light.webp#only-light>)

Click **Choose folder** and select the folder containing your characterization frames. Apertura will automatically identify the available ISO settings and their response, bias and dark frames. Click **Next** to begin the measurement.

[![add-camera-measure-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-dark.webp#only-dark>) [![add-camera-measure-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-measure-light.webp#only-light>)

Once the measurement is complete you can review the results. Click **View details** to inspect the measured parameters and plots. See [Understanding camera parameters](<https://h1ckstead.github.io/apertura/latest/add-camera/understanding-camera-parameters.html>) for help interpreting your results and choosing a linearity limit.

[![raw-response-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/raw-response-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/raw-response-dark.webp#only-dark>) [![raw-response-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/raw-response-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/raw-response-light.webp#only-light>)

Click **Save** to save your camera profile.

## Manual setup

If you already know your camera's parameters, select **Enter measured values manually** and click **Next**.

[![manual-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/manual-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/manual-dark.webp#only-dark>) [![manual-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/manual-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/manual-light.webp#only-light>)

Choose the green channel you use for photometry and enter the camera's dark current in e⁻/pixel/s.

For each ISO setting, you will need to enter:

- **Gain** (e⁻/ADU).
- **Read noise** (e⁻).
- **Linearity limit** (ADU).

You can configure a common linearity limit for all ISOs using one of the following options:

- **Known linearity limit** — enter a known limit in ADU.
- **75% of clipping** — enter a known clipping value in ADU.
- **75% of nominal ADC maximum** — enter your camera's RAW bit depth.

If the common limit is unsuitable for a particular ISO, select **ISO-specific linearity limit** and configure a separate limit for that ISO.

Click **Add another ISO** to configure additional ISO settings.

[![add-camera-manual-dark.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-manual-dark.webp#only-dark>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-manual-dark.webp#only-dark>) [![add-camera-manual-light.webp](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-manual-light.webp#only-light>)](<https://h1ckstead.github.io/apertura/latest/assets/images/screenshots/add-camera/add-camera-manual-light.webp#only-light>)

When you have entered all the required values, click **Save**.

## Choosing a green channel

Apertura supports three green modes for photometry: G1, G2 and Combined green. Combined green uses the average of the two green pixel values in each Bayer block. Choose the mode that corresponds to the green channel used to prepare your photometric images. When measuring from files, Apertura characterizes all three modes, so you can switch between them later without repeating the measurements.

## Updating your camera profile

You can return to your camera profile in **Mission Control** at any time to add more ISOs, repeat existing measurements or change the green mode and linearity limits. When measuring from files, Apertura selects only new ISOs by default, but you can also select previously measured ISOs if you wish to update their parameters. Since dark current is measured per camera rather than per ISO, there is no need to measure it again when adding another ISO. However, you may wish to do so if your observing temperatures change considerably.

Once your camera profile is ready, you can proceed to [Measuring stars with AstroImageJ](<https://h1ckstead.github.io/apertura/latest/measuring-stars-with-astroimagej.html>) or, if you have already prepared your measurement table, go straight to [Analyzing an observation](<https://h1ckstead.github.io/apertura/latest/analysis/analyzing-an-observation.html>).
