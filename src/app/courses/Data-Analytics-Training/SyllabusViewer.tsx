import { useState } from "react";

const syllabus = [
  {
    title: "Microsoft Excel",
    steps: [
      <><b>Introduction to Excel : </b> Excel Interface Overview
        • Navigating the Ribbon
        • Understanding Worksheets and Workbooks
        • Creating and Saving Workbooks
        • Data Entry and Editing
        • Customizing the Quick Access Toolbar
        • Excel File Formats

      </>,
      <><b>Excel Formula : </b>  Basic Arithmetic Formulas (SUM, SUBTRACT, MULTIPLY, DIVIDE)
        • AutoSum Function, Cell References (Relative, Absolute, Mixed)
        • Common Statistical Functions (AVERAGE, MEDIAN, MODE)
        • Text Formulas (CONCATENATE, LEFT, RIGHT)
        • Date Formulas (TODAY, NOW, DATE)
        • Logical Formulas (IF, AND, OR)</>,
      <><b>Formula Based Formatting : </b> • Conditional Formatting Rules
        • Highlighting Cells Based on Values
        • Data Bars, Color Scales, and Icon Sets
        • Custom Conditional Formatting
        • Managing Conditional Formatting Rules
        • Using Formulas in Conditional Formatting
        • Applying Conditional Formatting to Pivot Tables</>,
      <> <b>Conditional Statements & Logical Operators : </b> • IF Statements, Nested IF Statements, AND, OR Operators, NOT Operator
        • Combining Multiple Conditions
        • Using IF with Text, Numbers, and Dates
        • Conditional Formatting with Logical Operators</>,
      <><b>Text Functions : </b> CONCATENATE (or CONCAT), LEFT, RIGHT, MID, LEN, and TRIM
        • UPPER, LOWER, PROPER
        • SUBSTITUTE and REPLACE
        • FIND and SEARCH
        • TEXT Function for Formatting Numbers and Dates
      </>,
      <><b>Date and Time Functions : </b>
        TODAY and NOW
        • DATE and TIME
        • DAY, MONTH, YEAR, HOUR, MINUTE, SECOND
        • DATEDIF, NETWORKDAYS, EDATE, and EOMONTH
      </>,
      <><b>Excel Tables : </b>
        Creating and Formatting Excel Tables
        • Table Styles and Options
        • Sorting and Filtering Tables
        • Adding and Removing Table Rows/Columns
        • Structured References
        • Table Calculations and Totals
        • Converting Table to Range
      </>,
      <><b>Basic and Advanced Table Operations : </b>
        • Creating Dynamic Tables
        • Using Table Formulas
        • Advanced Filtering Techniques
        • Using Slicers with Tables
        • Advanced Sorting Techniques
        • Working with Subtotals
        • Merging and Splitting Tables
      </>,
      <><b>Data Pivoting with Different Examples : </b>
        • Creating Pivot tables, PivotTable Fields and Areas
        • Grouping Data in PivotTables
        • Pivotable Calculations (Sum, Count, Average)
        • Creating Pivot Charts
        • Filtering Pivot tables with Slicers and Timelines
        • Advanced Pivotable Techniques (Calculated Fields, Custom Calculations)
      </>,
      <><b>Cell Reference Functions : </b>
        • Understanding Cell References
        • Using Relative References
        • Using Absolute References
        • Mixed References
        • INDIRECT Function
        • OFFSET Function
        • Linking Cells Between Sheets and Workbooks
      </>,
      <><b>LookUp and VLookUp : </b>
        • Introduction to LookUp Functions
        • VLOOKUP Basics
        • HLOOKUP Basics
        • Using VLOOKUP with Exact and Approximate Match
        • Combining VLOOKUP with Other Functions
        • Common VLOOKUP Errors and Fixes
        • Alternatives to VLOOKUP (INDEX and MATCH)
      </>,
      <><b>Excel Data Visualization : </b>
        • Creating Basic Charts (Column, Line, Pie)
        • Customizing Chart Elements (Titles, Legends, Labels)
        • Using Sparklines for Miniature Charts
        • Creating Combo Charts
        • Using Conditional Formatting for Data Visualization
        • Creating Heat Maps
        • Using Data Bars and Color Scales
      </>,
      <><b>Introduction to Power Query : </b>
        • What is a Power Query?
        • Power Query Interface Overview
        • Loading Data into Power Query
        • Basic Data Transformation (Filter, Sort, Remove Columns)
        • Combining Data from Multiple Sources
        • Data Profiling in Power Query
        • Saving and Loading Data to Excel
      </>,
      <><b>Power Query Editor : </b>
        • Navigating the Power Query Editor
        • Applying Basic Transformations (Replace Values, Remove Duplicates)
        • Advanced Transformations (Pivot/Unpivot, Group By)
        • Creating Custom Columns
        • Merging Querie
        • Appending Queries
        • Managing Query Steps
      </>,
      <><b>Formatting Charts : </b>
        • Creating Column Charts
        • Creating Line Charts
        • Creating Pie Charts
        • Creating Bar Charts
        • Creating Area Charts
        • Creating Scatter Plots
        • Customizing Chart Types and Style
      </>,
      <><b>Creating Reports in Excel with Dataset : </b>
        • Data Preparation and Cleaning
        • Using PivotTables for Reports
        • Combining Multiple Data Sources
        • Adding Visual Elements (Charts, Sparklines)
        • Creating Interactive Dashboards
        • Automating Report Updates
        • Distributing and Sharing Reports
      </>,
    ]
  },
  {
    title: "Microsoft Power BI Tool",
    steps: [
      <><b>Introduction to Power BI : </b> • Overview of Power BI and its components
        • Power BI service vs. Power BI Desktop
        • Benefits of using Power BI for data analytics
        • Key features and capabilities of Power BI
        • Understanding the Power BI ecosystem
        • User interface and navigation
        • Basic concepts and terminology in Power BI

      </>,
      <><b>Installation of Power BI Desktop : </b> • System requirements for Power BI Desktop
        • Step-by-step installation guide
        • Initial setup and configuration
        • Updating Power BI Desktop
        • Troubleshooting common installation issues
        • Licensing and subscription options
        • Importing sample datasets for practice

      </>,
      <><b>Connecting Power BI with Other Sources : </b> • Supported data sources in Power BI
        • Connecting to databases, cloud services, and files
        • Data import methods and best practices
        • Managing data connections
        • Data refresh and scheduling
        • Handling data privacy and security
        • Using Power BI gateways</>,
      <><b>Basic Visualization in Power BI</b> • Types of visualizations available in Power BI
        • Creating basic charts and graphs
        • Customizing visualizations (colors, labels, titles)
        • Using slicers and filters
        • Creating and managing dashboards
        • Adding interactivity to visualizations
        • Publishing and sharing reports
      </>,
      <><b>Advanced Visualization in Power BI</b> • Using advanced chart types (waterfall, funnel, gauge)
        • Creating and using bookmarks
        • Implementing drill-through functionality
        • Using custom visuals from the marketplace
        • Creating dynamic visualizations with DAX
        • Advanced interactivity techniques
        • Combining multiple visualizations in a single report
      </>,
      <><b>Advanced DAX : </b> • Using advanced chart types (waterfall, funnel, gauge)
        • Creating and using bookmarks
        • Implementing drill-through functionality
        • Using custom visuals from the marketplace
        • Creating dynamic visualizations with DAX
        • Advanced interactivity techniques
        • Combining multiple visualizations in a single report
      </>,
      <><b>Introduction to Power Query : </b>
        • Overview of Power Query and its interface
        • Connecting to various data sources
        • Understanding the M language
        • Basic data import and transformation
        • Using the query editor for data preparation
        • Managing and combining queries
        • Best practices for efficient data queries
      </>,

    ]
  },
  {
    title: "SQL(Structured Query Language)",
    steps: [
      <><b>SQL Basics for Data Analysis : </b> • Introduction to SQL
        • Setting up the SQL environment
        • Basic SQL Commands
        • Creating and Deleting Databases and Tables
        • Importing and Exporting Data from CSV Files
      </>,
      <><b>Fundamentals of SQL Query : </b> • Anatomy of SQL Query
        • SQL Data Types and Operators
        • Filtering and Sorting Data in SQL
        • Aggregate functions in SQL
      </>,
      <><b>Dealing With Multiple Tables : </b> • Grouping Data – GROUP BY
        • HAVING
        • Subqueries
        • Joining tables using INNER JOIN, LEFT JOIN, RIGHT JOIN & FULL OUTER JOIN
        • Alias in SQL queries
        • Working with Multiple Tables Using Subqueries
        • Using Set Operators
        • Aggregating Data from Multiple Tables using GROUP BY and HAVING.</>,
      <><b>Advanced SQL Joins : </b>• Advanced Join Techniques

        • Joining multiple tables

        • Handling duplicate records and eliminating duplicates

        • Using UNION and UNION ALL to combine data from multiple tables

      </>,
      <><b>Type Casting & Math Functions : </b>• Mathematical Functions

        • Type Conversion Functions

        • Using CASE Statements to Perform Conditional Operations

      </>,
      <><b>DateTime & String Functions
        : </b>• Working with date/time data in SQL
        • Date/time functions
        • Formatting date/time data
        • String manipulation functions (e.g. UPPER, LOWER, LEFT, RIGHT, etc.)
        • Regular expressions in SQL for string operations
        • Using CONCAT_WS to concatenate strings with a separator
      </>,
      <><b>Window Functions
        : </b>• Syntax of Windows Function
        • Ranking functions (e.g. ROW_NUMBER, RANK, DENSE_RANK, etc.)
        • Aggregate functions using windows (e.g. SUM, AVG, MAX, MIN, etc.)
        • Partitioning data for window functions
        • Understanding the difference between row-based and aggregate-based window functions
      </>,
      <><b>Complex queries using CTE & Pivoting
        : </b>• Common Table Expressions(CTE)

        • Recursive CTEs for Hierarchical Data

        • Combining CTEs with Window Functions and Subqueries

        • Understanding the Performance Implications of CTEs
      </>,
      <><b>Database Management & Schema Design
        : </b>• Understanding The Relational Model and Database Schema Design
        • Normalization and Denormalization of Database Tables
        • Database Administration Tasks
        • Implementing Indexes and Constraints for Data Integrity
        • Designing Efficient Database Queries for Performance Optimization
      </>,
    ]
  },
  {
    title: "AI Analytics Platform - Alteryx",
    steps: [
      <><b>Introduction to Alteryx : </b> • Overview of Alteryx
        • Key Features and Benefits

        • Use Cases and Applications

        • Comparison with Other Data Analytics Tools

        • Alteryx Designer Interface

        • Licensing and Pricing

        • Alteryx Community and Resources

      </>,
      <><b>Installation of Alteryx : </b> • System Requirements

        • Step-by-Step Installation Guide

        • Post-Installation Configuration

        • Licensing and Activation

        • Troubleshooting Common Installation Issues

        • Updating Alteryx

        • Uninstalling Alteryx
      </>,
      <><b>In/Out Tools : </b>• Input Data Tool

        • Output Data Tool

        • Directory Tool

        • Text Input Tool

        • Download Tool

        • SharePoint Input Tool

        • Blob Input Tool

      </>,
      <><b>Preparation Tools : </b> • Data Cleansing Tool

        • Filter Tool

        • Select Tool

        • Sort Tool

        • Sample Tool

        • Unique Tool

        • Generate Rows Tool
      </>,
      <><b>Join Tools : </b>• Join Tool

        • Union Tool

        • Find Replace Tool

        • Append Fields Tool

        • Make Group Tool

        • Fuzzy Match Tool

        • Spatial Match Tool
      </>,
      <><b>Transform Tools: </b>• Cross Tab Tool

        • Transpose Tool

        • Formula Tool

        • Multi-Field Formula Tool

        • Running Total Tool

        • Tile Tool

        • Imputation Tool


      </>,
      <><b>Reporting Tools : </b>
        • Table Tool

        • Charting Tool

        • Layout Tool

        • Render Tool

        • Report Map Tool

        • Text Box Tool

        • Email Tool
      </>,
      <><b>Database Tools : </b>
        • Connect In-DB Tool

        • Data Stream In Tool

        • Filter In-DB Tool

        • Formula In-DB Tool

        • Join In-DB Tool

        • Summarize In-DB Tool

        • Write Data In-DB Tool
      </>,
      <><b>Documentation Tools : </b>
        • Comment Tool

        • Tool Container

        • Block Until Done Tool

        • Message Tool

        • Summarize Tool

        • Tool Annotation

        • Metadata Output Tool
      </>,
      <><b>Full Workflow : </b>
        • Designing a Workflow

        • Best Practices for Workflow Management

        • Debugging and Error Handling

        • Workflow Automation

        • Performance Optimization

        • Sharing & Collaboration

        • Real-World Workflow Examples
      </>,

    ]
  }
];

function SyllabusViewer() {
  const [activeTopic, setActiveTopic] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  const current = syllabus[activeTopic];

  const handleNext = () => {
    if (activeStep < current.steps.length - 1) {
      setActiveStep(activeStep + 1);
    } else if (activeTopic < syllabus.length - 1) {
      setActiveTopic(activeTopic + 1);
      setActiveStep(0);
    }
  };

  const handlePrev = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
    } else if (activeTopic > 0) {
      const prevTopic = activeTopic - 1;
      setActiveTopic(prevTopic);
      setActiveStep(syllabus[prevTopic].steps.length - 1);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

      <div className="lg:col-span-8 bg-white shadow-xl rounded-xl p-8">
        <h3 className="text-2xl font-bold text-[#0b1444] mb-4">
          {current.title}
        </h3>

        <p className="text-gray-700 leading-relaxed">
          {current.steps[activeStep]}
        </p>

        <p className="text-sm text-gray-500 mt-4">
          Step {activeStep + 1} of {current.steps.length}
        </p>

        <div className="flex justify-between mt-10">
          <button
            onClick={handlePrev}
            disabled={activeTopic === 0 && activeStep === 0}
            className="px-6 py-3 bg-gray-200 rounded-md disabled:opacity-50"
          >
            ← Previous
          </button>

          <button
            onClick={handleNext}
            className="px-6 py-3 bg-primary text-white rounded-md"
          >
            {activeStep === current.steps.length - 1
              ? "Next Topic →"
              : "Next →"}
          </button>
        </div>
      </div>

      <div className="lg:col-span-4 bg-white shadow-xl rounded-xl p-6">
        <h4 className="font-bold text-lg mb-4">Course Topics</h4>

        <ul className="space-y-3">
          {syllabus.map((item, index) => (
            <li
              key={index}
              onClick={() => {
                setActiveTopic(index);
                setActiveStep(0);
              }}
              className={`p-3 rounded-md cursor-pointer border transition
                ${activeTopic === index
                  ? "bg-primary text-white"
                  : "bg-gray-100 hover:bg-gray-200"
                }`}
            >
              {item.title}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}

export default SyllabusViewer;
