/**
 * Getoff.it Chrome Extension - Background Service Worker
 * Handles Bluetooth connections and Lovense API communication
 */

// Lovense device characteristics
const LOVENSE_SERVICE_UUID = '6e400001-b5a3-f393-e0a9-e50e24dcca9e';
const LOVENSE_TX_CHAR_UUID = '6e400002-b5a3-f393-e0a9-e50e24dcca9e';
const LOVENSE_RX_CHAR_UUID = '6e400003-b5a3-f393-e0a9-e50e24dcca9e';

class LovenseController {
  constructor() {
    this.device = null;
    this.txCharacteristic = null;
    this.isConnected = false;
    this.patternIntervals = {};
  }

  /**
   * Connect to Lovense device via Web Bluetooth
   */
  async connect() {
    try {
      // Request Bluetooth device
      this.device = await navigator.bluetooth.requestDevice({
        filters: [
          { namePrefix: 'LVS-' }, // Lovense devices
          { services: [LOVENSE_SERVICE_UUID] }
        ],
        optionalServices: [LOVENSE_SERVICE_UUID]
      });

      // Connect to GATT server
      const server = await this.device.gatt.connect();

      // Get the Lovense service
      const service = await server.getPrimaryService(LOVENSE_SERVICE_UUID);

      // Get characteristics
      this.txCharacteristic = await service.getCharacteristic(LOVENSE_TX_CHAR_UUID);

      // Set up notifications for responses
      const rxCharacteristic = await service.getCharacteristic(LOVENSE_RX_CHAR_UUID);
      await rxCharacteristic.startNotifications();
      rxCharacteristic.addEventListener('characteristicvaluechanged', this.handleNotification.bind(this));

      // Listen for disconnection
      this.device.addEventListener('gattserverdisconnected', () => {
        this.isConnected = false;
        this.device = null;
        console.log('Device disconnected');
      });

      this.isConnected = true;
      return { success: true };

    } catch (error) {
      console.error('Connection failed:', error);
      return {
        success: false,
        error: this.getErrorMessage(error)
      };
    }
  }

  /**
   * Disconnect from device
   */
  async disconnect() {
    this.stopAllPatterns();

    if (this.device && this.device.gatt.connected) {
      await this.device.gatt.disconnect();
    }

    this.device = null;
    this.txCharacteristic = null;
    this.isConnected = false;

    return { success: true };
  }

  /**
   * Set vibration intensity (0-3 maps to 0-20)
   */
  async setIntensity(level) {
    if (!this.isConnected || !this.txCharacteristic) {
      return { success: false, error: 'Not connected' };
    }

    this.stopAllPatterns();

    // Map 0-3 to Lovense's 0-20 scale
    const intensityMap = {
      0: 0,
      1: 5,
      2: 12,
      3: 20
    };

    const intensity = intensityMap[level] || 0;

    try {
      // Lovense command format: Vibrate:X;
      const command = `Vibrate:${intensity};`;
      await this.sendCommand(command);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Set vibration pattern
   */
  async setPattern(pattern) {
    if (!this.isConnected || !this.txCharacteristic) {
      return { success: false, error: 'Not connected' };
    }

    this.stopAllPatterns();

    try {
      switch (pattern) {
        case 'pulse':
          this.startPulsePattern();
          break;
        case 'wave':
          this.startWavePattern();
          break;
        case 'surge':
          this.startSurgePattern();
          break;
        default:
          return { success: false, error: 'Unknown pattern' };
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Pulse pattern - on/off rhythmic
   */
  startPulsePattern() {
    let isOn = false;
    this.patternIntervals.pulse = setInterval(async () => {
      isOn = !isOn;
      await this.sendCommand(`Vibrate:${isOn ? 15 : 0};`);
    }, 500);
  }

  /**
   * Wave pattern - gradual increase/decrease
   */
  startWavePattern() {
    let intensity = 0;
    let direction = 1;
    this.patternIntervals.wave = setInterval(async () => {
      intensity += direction * 2;
      if (intensity >= 20) direction = -1;
      if (intensity <= 0) direction = 1;
      await this.sendCommand(`Vibrate:${intensity};`);
    }, 200);
  }

  /**
   * Surge pattern - quick bursts
   */
  startSurgePattern() {
    const pattern = [0, 20, 0, 0, 20, 20, 0];
    let index = 0;
    this.patternIntervals.surge = setInterval(async () => {
      await this.sendCommand(`Vibrate:${pattern[index]};`);
      index = (index + 1) % pattern.length;
    }, 300);
  }

  /**
   * Stop all running patterns
   */
  stopAllPatterns() {
    Object.values(this.patternIntervals).forEach(interval => {
      clearInterval(interval);
    });
    this.patternIntervals = {};
  }

  /**
   * Send command to device
   */
  async sendCommand(command) {
    if (!this.txCharacteristic) {
      throw new Error('Not connected');
    }

    const encoder = new TextEncoder();
    const data = encoder.encode(command);
    await this.txCharacteristic.writeValue(data);
  }

  /**
   * Handle incoming notifications from device
   */
  handleNotification(event) {
    const decoder = new TextDecoder();
    const value = decoder.decode(event.target.value);
    console.log('Device response:', value);
  }

  /**
   * Get user-friendly error message
   */
  getErrorMessage(error) {
    if (error.name === 'NotFoundError') {
      return 'No device selected. Please try again.';
    }
    if (error.name === 'SecurityError') {
      return 'Bluetooth permission denied.';
    }
    if (error.name === 'NotSupportedError') {
      return 'Bluetooth not supported in this browser.';
    }
    return error.message || 'Connection failed';
  }
}

// Initialize controller
const lovense = new LovenseController();

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  handleMessage(message).then(sendResponse);
  return true; // Keep channel open for async response
});

async function handleMessage(message) {
  switch (message.action) {
    case 'connect':
      return await lovense.connect();

    case 'disconnect':
      return await lovense.disconnect();

    case 'setIntensity':
      return await lovense.setIntensity(message.level);

    case 'setPattern':
      return await lovense.setPattern(message.pattern);

    case 'getStatus':
      return {
        success: true,
        connected: lovense.isConnected
      };

    default:
      return { success: false, error: 'Unknown action' };
  }
}

// Log extension loaded
console.log('Getoff.it extension loaded');
