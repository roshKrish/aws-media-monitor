# AWS Media Monitor

A web-based monitoring dashboard for AWS MediaLive, MediaPackage, and Slates management. This application provides real-time visibility into your AWS media services with a clean, responsive interface.

## 🎯 Features

### Current Features
- **Three-Panel Dashboard**: Dedicated panels for MediaLive, MediaPackage, and Slates
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode UI**: Modern, eye-friendly dark theme
- **Real-time Status Indicators**: Visual health status for each service
- **Manual Refresh**: Individual refresh buttons for each panel
- **Modular Architecture**: Clean separation of concerns for easy maintenance and extension

### MediaLive Panel
- Channel monitoring and status
- Input attachment information
- Codec and destination details
- Channel state tracking (Running/Idle)

### MediaPackage Panel
- Channel overview
- Origin endpoint tracking
- HLS, DASH, and CMAF support
- Endpoint URL display

### Slates Panel
- Slate inventory management
- Active slate monitoring
- Slate status tracking
- Usage history

## 📋 Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- AWS Account with MediaLive and MediaPackage access (for production use)
- Basic understanding of AWS media services

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/roshKrish/aws-media-monitor.git
cd aws-media-monitor
```

### 2. Configuration Setup

Copy the example configuration file:

```bash
cp config.js.example config.js
```

Edit `config.js` with your AWS settings:

```javascript
const config = {
    aws: {
        region: 'us-east-1',  // Your AWS region
        credentials: {
            // Configure your AWS credentials
            // See AWS SDK documentation for credential options
        }
    },
    app: {
        refreshInterval: 30000,  // Refresh interval in milliseconds
        autoRefresh: false       // Enable/disable auto-refresh
    }
};
```

**Note**: Never commit `config.js` to version control. It's already in `.gitignore` to prevent accidental commits.

### 3. Launch the Application

Simply open `index.html` in your web browser:

```bash
# Using Python's built-in server (if available)
python -m http.server 8000

# Or using Node.js http-server (if installed)
npx http-server

# Or just open the file directly
open index.html  # macOS
start index.html # Windows
xdg-open index.html # Linux
```

Then navigate to `http://localhost:8000` in your browser.

## 📁 Project Structure

```
aws-media-monitor/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # Application styles
├── js/
│   ├── app.js            # Main application logic
│   ├── medialive.js      # MediaLive module
│   ├── mediapackage.js   # MediaPackage module
│   └── slates.js         # Slates module
├── config.js.example      # Configuration template
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## 🔧 Configuration Guide

### AWS Credentials

There are several ways to configure AWS credentials:

#### Option 1: AWS SDK Default Credential Provider Chain (Recommended)
The AWS SDK will automatically look for credentials in:
1. Environment variables (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`)
2. Shared credentials file (`~/.aws/credentials`)
3. IAM role (when running on EC2)

#### Option 2: Explicit Credentials (Not Recommended for Production)
```javascript
credentials: {
    accessKeyId: 'YOUR_ACCESS_KEY_ID',
    secretAccessKey: 'YOUR_SECRET_ACCESS_KEY'
}
```

#### Option 3: Temporary Credentials
```javascript
credentials: {
    accessKeyId: 'YOUR_ACCESS_KEY_ID',
    secretAccessKey: 'YOUR_SECRET_ACCESS_KEY',
    sessionToken: 'YOUR_SESSION_TOKEN'
}
```

### Application Settings

```javascript
app: {
    refreshInterval: 30000,  // How often to refresh data (milliseconds)
    autoRefresh: false,      // Enable automatic refresh
    debug: false            // Enable debug logging
}
```

### Service-Specific Settings

Each service can be individually configured:

```javascript
mediaLive: {
    enabled: true,
    maxChannels: 50,
    // tags: { Environment: 'Production' }  // Optional filtering
},
mediaPackage: {
    enabled: true,
    maxChannels: 50,
    showEndpointUrls: true
},
slates: {
    enabled: true,
    // s3Bucket: 'your-slates-bucket',
    // s3Prefix: 'slates/'
}
```

## 🎨 Customization

### Styling

The application uses CSS custom properties (variables) for easy theming. Edit `css/styles.css`:

```css
:root {
    --bg-primary: #1a1d23;
    --bg-secondary: #252930;
    --text-primary: #e8eaed;
    --medialive-accent: #ff6b35;
    --mediapackage-accent: #4ecdc4;
    --slates-accent: #f7b731;
}
```

### Adding Custom Functionality

Each module (`medialive.js`, `mediapackage.js`, `slates.js`) follows the Revealing Module Pattern:

```javascript
const YourModule = (function() {
    'use strict';
    
    function init() {
        // Initialization code
    }
    
    function refresh() {
        // Refresh logic
    }
    
    return {
        init,
        refresh
    };
})();
```

## 🔐 Security Best Practices

1. **Never commit credentials**: `config.js` is in `.gitignore` - keep it that way
2. **Use IAM roles**: When deploying to AWS, use IAM roles instead of hard-coded credentials
3. **Principle of least privilege**: Grant only necessary permissions
4. **Rotate credentials**: Regularly rotate access keys
5. **Use HTTPS**: Always serve over HTTPS in production

## 🚧 Current Limitations

This is a **framework/foundation** with placeholder data. To use with real AWS services, you'll need to:

1. **Add AWS SDK**: Include the AWS SDK for JavaScript
   ```html
   <script src="https://sdk.amazonaws.com/js/aws-sdk-2.1000.0.min.js"></script>
   ```

2. **Implement API Calls**: Replace placeholder data with actual AWS API calls
   ```javascript
   // Example for MediaLive
   const medialive = new AWS.MediaLive({region: config.aws.region});
   medialive.listChannels({}, function(err, data) {
       if (err) console.error(err);
       else displayMediaLiveData(data);
   });
   ```

3. **Handle Authentication**: Implement proper AWS authentication flow

4. **Add Error Handling**: Implement comprehensive error handling for API calls

5. **Consider Backend**: For production use, consider a backend service to:
   - Proxy AWS API calls
   - Cache responses
   - Handle authentication securely
   - Implement rate limiting

## 🔮 Future Enhancements

- [ ] AWS SDK integration
- [ ] Real-time updates using WebSockets/EventBridge
- [ ] CloudWatch metrics integration
- [ ] Alerts and notifications
- [ ] Historical data and trends
- [ ] Export functionality (CSV, JSON)
- [ ] User preferences and saved views
- [ ] Multi-region support
- [ ] Role-based access control
- [ ] Slate upload and management interface
- [ ] Channel start/stop controls
- [ ] Automated testing suite
- [ ] Docker containerization
- [ ] CI/CD pipeline

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For issues, questions, or contributions, please:
- Open an issue on GitHub
- Check existing issues for solutions
- Review the documentation

## 📚 Resources

- [AWS MediaLive Documentation](https://docs.aws.amazon.com/medialive/)
- [AWS MediaPackage Documentation](https://docs.aws.amazon.com/mediapackage/)
- [AWS SDK for JavaScript](https://docs.aws.amazon.com/sdk-for-javascript/)
- [AWS IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html)

## 🙏 Acknowledgments

- Built with vanilla JavaScript - no frameworks required
- Designed for AWS media services professionals
- Inspired by modern monitoring dashboards

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Status**: Framework/Foundation - Ready for AWS integration