package edu.cit.bramwell.wealthwise;

import org.junit.platform.suite.api.SelectClasses;
import org.junit.platform.suite.api.Suite;

import edu.cit.bramwell.wealthwise.features.auth.AuthControllerTest;
import edu.cit.bramwell.wealthwise.features.budgets.BudgetControllerTest;
import edu.cit.bramwell.wealthwise.features.reports.ReportControllerTest;
import edu.cit.bramwell.wealthwise.features.transactions.TransactionControllerTest;

@Suite
@SelectClasses({
    AuthControllerTest.class,
    TransactionControllerTest.class,
    BudgetControllerTest.class,
    ReportControllerTest.class,
})
public class RegressionTestSuite {
    // Empty — JUnit 5 discovers and runs all listed classes
}
