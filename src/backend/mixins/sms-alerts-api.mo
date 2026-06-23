mixin (smsConfig : { var gatewayUrl : Text; var apiKey : Text; var messageTemplate : Text }) {

  public func setSmsGatewayConfig(gatewayUrl : Text, apiKey : Text, template : Text) : async () {
    smsConfig.gatewayUrl := gatewayUrl;
    smsConfig.apiKey := apiKey;
    smsConfig.messageTemplate := template;
  };

  public query func getSmsGatewayConfig() : async { gatewayUrl : Text; apiKey : Text; messageTemplate : Text } {
    {
      gatewayUrl = smsConfig.gatewayUrl;
      apiKey = smsConfig.apiKey;
      messageTemplate = smsConfig.messageTemplate;
    };
  };
};
