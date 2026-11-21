import { ContactPage } from '../pages/ContactPage.js';

export async function runFormsSpecs(driver, reporter) {
  const suite = '04 - Interactive Forms & Contact Validation';
  console.log(`\n--- Starting Suite: ${suite} ---`);
  const contact = new ContactPage(driver);

  // Test 1: Direct Communication Channels & Hubs
  const startT1 = Date.now();
  try {
    await contact.open();
    const channels = await contact.getDirectChannels();
    if (!channels.wa.includes('wa.me/917387614003')) {
      throw new Error(`Invalid WhatsApp channel URL: ${channels.wa}`);
    }
    if (!channels.tel.includes('tel:+917387614003')) {
      throw new Error(`Invalid Telephone channel URL: ${channels.tel}`);
    }
    if (!channels.mail.includes('mailto:jaihindcarrentals@gmail.com')) {
      throw new Error(`Invalid Email channel URL: ${channels.mail}`);
    }
    if (!channels.insta.includes('instagram.com/jai_hind_self_drive')) {
      throw new Error(`Invalid Instagram channel URL: ${channels.insta}`);
    }

    const hubsCount = await contact.getHubsCount();
    if (hubsCount !== 6) {
      throw new Error(`Expected 6 delivery hubs on Contact Page, found ${hubsCount}`);
    }

    reporter.record({
      suite,
      name: 'Direct Contact Channels (Phone, WhatsApp, Email, Instagram) & 6 Hubs',
      status: 'PASSED',
      duration: Date.now() - startT1,
      category: 'Integration',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Direct Contact Channels (Phone, WhatsApp, Email, Instagram) & 6 Hubs',
      status: 'FAILED',
      duration: Date.now() - startT1,
      error: err,
      category: 'Integration',
    });
  }

  // Test 2: Empty Form Submission Validation Error Display
  const startT2 = Date.now();
  try {
    await contact.open();
    await contact.submit();

    const nameError = await contact.getFullNameError();
    const phoneError = await contact.getPhoneNumberError();

    if (!nameError.includes('Please enter your name.')) {
      throw new Error(`Expected name error "Please enter your name.", got "${nameError}"`);
    }
    if (!phoneError.includes('Please enter your phone number.')) {
      throw new Error(`Expected phone error "Please enter your phone number.", got "${phoneError}"`);
    }

    const screenshot = await contact.takeScreenshot('04_empty_form_errors');
    reporter.record({
      suite,
      name: 'Required Field Validation Errors for Empty Submission',
      status: 'PASSED',
      duration: Date.now() - startT2,
      screenshot,
      category: 'Forms',
    });
  } catch (err) {
    const screenshot = await contact.takeScreenshot('04_empty_form_fail');
    reporter.record({
      suite,
      name: 'Required Field Validation Errors for Empty Submission',
      status: 'FAILED',
      duration: Date.now() - startT2,
      error: err,
      screenshot,
      category: 'Forms',
    });
  }

  // Test 3: Invalid Phone Format Validation (Regex Enforcement)
  const startT3 = Date.now();
  try {
    await contact.open();
    await contact.fillForm({ fullName: 'Rohan Deshmukh', phoneNumber: '9822' });
    await contact.submit();

    const phoneError = await contact.getPhoneNumberError();
    if (!phoneError.includes('Please enter a valid 10-digit mobile number.')) {
      throw new Error(`Expected invalid phone format error, got "${phoneError}"`);
    }

    reporter.record({
      suite,
      name: 'Mobile Phone Number Format Regex Validation',
      status: 'PASSED',
      duration: Date.now() - startT3,
      category: 'Forms',
    });
  } catch (err) {
    reporter.record({
      suite,
      name: 'Mobile Phone Number Format Regex Validation',
      status: 'FAILED',
      duration: Date.now() - startT3,
      error: err,
      category: 'Forms',
    });
  }

  // Test 4: Valid Form Submission & WhatsApp URL Message Construction
  const startT4 = Date.now();
  try {
    await contact.open();

    // Spy on window.open to intercept the generated WhatsApp URL
    await driver.executeScript(() => {
      window.__lastOpenedUrl = null;
      window.open = function(url) {
        window.__lastOpenedUrl = url;
        return null;
      };
    });

    await contact.fillForm({
      fullName: 'Vikram Joshi',
      phoneNumber: '9876543210',
      vehicle: '2026 Maruti Suzuki Ertiga (White)',
      date: '2026-12-01',
      message: 'Family weekend trip to Mahabaleshwar',
    });

    await contact.submit();

    const openedUrl = await driver.executeScript(() => window.__lastOpenedUrl);

    if (!openedUrl) {
      throw new Error('window.open was not called after valid form submission');
    }
    if (!openedUrl.includes('https://wa.me/917387614003?text=')) {
      throw new Error(`Generated URL does not match WhatsApp concierge base: ${openedUrl}`);
    }

    const decodedMessage = decodeURIComponent(openedUrl.split('text=')[1]);
    if (!decodedMessage.includes('Vikram Joshi') || !decodedMessage.includes('9876543210')) {
      throw new Error(`Decoded WhatsApp message missing customer data: ${decodedMessage}`);
    }

    const screenshot = await contact.takeScreenshot('04_valid_form_submission');
    reporter.record({
      suite,
      name: 'Valid Enquiry Form Formats Pre-filled WhatsApp Concierge URL',
      status: 'PASSED',
      duration: Date.now() - startT4,
      screenshot,
      category: 'Forms',
    });
  } catch (err) {
    const screenshot = await contact.takeScreenshot('04_valid_form_fail');
    reporter.record({
      suite,
      name: 'Valid Enquiry Form Formats Pre-filled WhatsApp Concierge URL',
      status: 'FAILED',
      duration: Date.now() - startT4,
      error: err,
      screenshot,
      category: 'Forms',
    });
  }
}
