/**
 * Getoff.it Chrome Extension - Popup Controller
 * Just getoff.it™
 */

class GetoffController {
  constructor() {
    this.isConnected = false;
    this.currentIntensity = 0;
    this.currentPattern = null;
    this.ageVerified = false;

    this.init();
  }

  async init() {
    // Check age verification status
    const verified = await this.checkAgeVerification();

    if (!verified) {
      this.showAgeModal();
    } else {
      this.ageVerified = true;
      this.setupEventListeners();
      this.checkConnectionStatus();
    }
  }

  async checkAgeVerification() {
    return new Promise((resolve) => {
      chrome.storage.local.get(['ageVerified'], (result) => {
        resolve(result.ageVerified === true);
      });
    });
  }

  showAgeModal() {
    const modal = document.getElementById('ageModal');
    modal.classList.add('visible');

    document.getElementById('ageConfirmBtn').addEventListener('click', () => {
      chrome.storage.local.set({ ageVerified: true }, () => {
        this.ageVerified = true;
        modal.classList.remove('visible');
        this.setupEventListeners();
        this.checkConnectionStatus();
      });
    });

    document.getElementById('ageCancelBtn').addEventListener('click', () => {
      window.close();
    });
  }

  setupEventListeners() {
    // Connect button
    document.getElementById('connectBtn').addEventListener('click', () => {
      this.toggleConnection();
    });

    // Intensity buttons
    document.querySelectorAll('.intensity-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const level = parseInt(e.currentTarget.dataset.level);
        this.setIntensity(level);
      });
    });

    // Pattern buttons
    document.querySelectorAll('.pattern-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pattern = e.currentTarget.dataset.pattern;
        this.setPattern(pattern);
      });
    });

    // Legal link
    document.getElementById('legalLink').addEventListener('click', (e) => {
      e.preventDefault();
      chrome.tabs.create({ url: 'legal/index.html' });
    });
  }

  async checkConnectionStatus() {
    // Check if we have a stored connection
    chrome.storage.local.get(['deviceConnected'], (result) => {
      if (result.deviceConnected) {
        this.updateConnectionUI(true);
      }
    });
  }

  async toggleConnection() {
    if (this.isConnected) {
      await this.disconnect();
    } else {
      await this.connect();
    }
  }

  async connect() {
    const connectBtn = document.getElementById('connectBtn');
    connectBtn.innerHTML = '<span class="btn-icon">&#8987;</span> Connecting...';
    connectBtn.disabled = true;

    try {
      // Send message to background script to initiate Bluetooth connection
      const response = await this.sendMessage({ action: 'connect' });

      if (response.success) {
        this.updateConnectionUI(true);
        chrome.storage.local.set({ deviceConnected: true });
      } else {
        this.showError(response.error || 'Connection failed');
        this.updateConnectionUI(false);
      }
    } catch (error) {
      console.error('Connection error:', error);
      this.showError('Failed to connect. Make sure Bluetooth is enabled.');
      this.updateConnectionUI(false);
    }

    connectBtn.disabled = false;
  }

  async disconnect() {
    try {
      await this.sendMessage({ action: 'disconnect' });
      this.updateConnectionUI(false);
      chrome.storage.local.set({ deviceConnected: false });
    } catch (error) {
      console.error('Disconnect error:', error);
    }
  }

  updateConnectionUI(connected) {
    this.isConnected = connected;

    const statusDot = document.querySelector('.status-dot');
    const statusText = document.getElementById('statusText');
    const connectBtn = document.getElementById('connectBtn');
    const controlPanel = document.getElementById('controlPanel');

    if (connected) {
      statusDot.classList.add('connected');
      statusText.textContent = 'Connected';
      connectBtn.innerHTML = '<span class="btn-icon">&#10003;</span> Connected';
      connectBtn.classList.add('connected');
      controlPanel.classList.add('visible');
    } else {
      statusDot.classList.remove('connected');
      statusText.textContent = 'Not Connected';
      connectBtn.innerHTML = '<span class="btn-icon">&#9889;</span> Connect Device';
      connectBtn.classList.remove('connected');
      controlPanel.classList.remove('visible');
    }
  }

  async setIntensity(level) {
    if (!this.isConnected) return;

    this.currentIntensity = level;
    this.currentPattern = null;

    // Update UI
    document.querySelectorAll('.intensity-btn').forEach(btn => {
      btn.classList.remove('active');
      if (parseInt(btn.dataset.level) === level) {
        btn.classList.add('active');
      }
    });
    document.querySelectorAll('.pattern-btn').forEach(btn => {
      btn.classList.remove('active');
    });

    // Send command to device
    try {
      await this.sendMessage({
        action: 'setIntensity',
        level: level
      });
    } catch (error) {
      console.error('Failed to set intensity:', error);
    }
  }

  async setPattern(pattern) {
    if (!this.isConnected) return;

    this.currentPattern = pattern;

    // Update UI
    document.querySelectorAll('.pattern-btn').forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.pattern === pattern) {
        btn.classList.add('active');
      }
    });
    document.querySelectorAll('.intensity-btn').forEach(btn => {
      btn.classList.remove('active');
    });

    // Send command to device
    try {
      await this.sendMessage({
        action: 'setPattern',
        pattern: pattern
      });
    } catch (error) {
      console.error('Failed to set pattern:', error);
    }
  }

  sendMessage(message) {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage(message, (response) => {
        if (chrome.runtime.lastError) {
          reject(chrome.runtime.lastError);
        } else {
          resolve(response);
        }
      });
    });
  }

  showError(message) {
    // Simple error display - could be enhanced with toast notifications
    const statusText = document.getElementById('statusText');
    statusText.textContent = message;
    statusText.style.color = '#ef4444';

    setTimeout(() => {
      statusText.style.color = '';
      statusText.textContent = 'Not Connected';
    }, 3000);
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  new GetoffController();
});
