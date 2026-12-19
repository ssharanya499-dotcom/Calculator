
#include "crow.h"
#include <iostream>
#include <stdexcept>
#include <sstream>
#include <iomanip>

using namespace std;

double calculate(double a, double b, char op)
{
    switch (op)
    {
        case '+':
            return a + b;

        case '-':
            return a - b;

        case '*':
            return a * b;

        case '/':
            if (b != 0)
                return a / b;

            throw runtime_error("Division by zero");

        default:
            throw runtime_error("Invalid operator");
    }
}

int main()
{
    crow::SimpleApp app;

    CROW_ROUTE(app, "/calculate")
    ([](const crow::request& req) {

        crow::response response;

        response.add_header(
            "Access-Control-Allow-Origin", "*"
        );

        try
        {
            const char* a = req.url_params.get("a");
            const char* b = req.url_params.get("b");
            const char* op = req.url_params.get("op");

            if (!a || !b || !op || op[0] == '\0')
                throw runtime_error("Missing parameters");

            double first = stod(a);
            double second = stod(b);

            double result = calculate(first, second, op[0]);

            ostringstream output;
            output << setprecision(15) << result;

            response.body = output.str();
            response.code = 200;
        }
        catch (const exception& e)
        {
            response.body = e.what();
            response.code = 400;
        }

        return response;
    });

    cout << "Calculator server running at http://localhost:18080\n";

    app.port(18080).multithreaded().run();

    return 0;
}
