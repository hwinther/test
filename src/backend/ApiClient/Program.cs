using Refit;
using WebApi.Client;

var testApiClient = RestService.ForGenerated<IExampleAPI>("https://localhost:44380");
await testApiClient.Ping();