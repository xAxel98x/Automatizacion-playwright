module.exports = {
  default: `--require-module @babel/register --require steps/**/*.js --format @cucumber/pretty-formatter --format json:./reports/cucumber_report.json`
};
