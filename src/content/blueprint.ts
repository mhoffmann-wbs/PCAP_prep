// PCAP exam blueprint: the single source of truth for sections, weights,
// objectives and sub-points. Core objective titles and sub-points are verbatim
// from the PCAP-31-04 syllabus (blueprint v1.5, revised 2026-11-02):
// https://pythoninstitute.org/pcap-exam-syllabus
// (Italics in the syllabus, such as _requirements.txt_, are written as code or
// plain text here.) If the syllabus changes, update this file first.
//
// Exam tags: an objective or sub-point without `exams` belongs to both exams.
// `exams: ['31-04']` marks topics that PCAP-31-03 does not cover; the extra
// objectives x.1–x.8 (`exams: ['31-03']`) cover what only PCAP-31-03 has.
// The 31-03 syllabus is much coarser than 31-04's, so the sub-point tags are a
// judgement call (PLAN.md §3b); tags were set on 2026-12-07.

export type ExamId = '31-04' | '31-03'

export const EXAM_IDS: readonly ExamId[] = ['31-04', '31-03']

export const PE2_URL = 'https://edube.org/study/pe2'

/** The PCEP twin of this app, for refreshing prerequisites. */
export const PCEP_APP_URL = 'https://mhoffmann-wbs.github.io/PCEP_prep/'

export interface Subpoint {
  /** `${objectiveId}.${n}`, e.g. "4.5.2.3" */
  id: string
  text: string
  exams?: ExamId[]
}

export interface Objective {
  /** Syllabus id, e.g. "4.5.2", or "x.1" for a 31-03 extra. */
  id: string
  /** 31-04 section number ("1"–"6"), or "x" for the 31-03 extras. */
  sectionId: string
  /** Syllabus sub-group, e.g. "4.5" ("Inheritance and Polymorphism"). */
  groupId: string
  title: string
  subpoints: Subpoint[]
  exams?: ExamId[]
  /** For extras: the PCAP-31-03 objectives the topic comes from. */
  source?: string
}

export interface Section {
  id: string
  title: string
  /** Blueprint scoring weight in percent (not a question-count share). */
  weight: number
  /** Number of exam items. */
  items: number
  objectiveIds: string[]
}

export interface ExamProfile {
  id: ExamId
  name: string
  syllabusUrl: string
  items: number
  minutes: number
  passPercent: number
  sections: Section[]
}

type RawObjective = { id: string; title: string; subpoints: (string | [string, ExamId[]])[]; exams?: ExamId[]; source?: string }

const sub = (text: string, exams: ExamId[]): [string, ExamId[]] => [text, exams]

const RAW: Record<string, RawObjective[]> = {
  '1': [
    {
      id: '1.1.1',
      title: 'Apply module import statements and namespace rules',
      subpoints: [
        'Use the `import` statement to load a module.',
        'Use `from ... import` to import selected objects from a module.',
        'Create aliases using `import ... as` and `from ... import ... as`.',
        'Explain the effects and risks of wildcard imports using `from ... import *`.',
        'Distinguish between module names, imported object names, and aliases in the current namespace.',
        'Use fully qualified names to access objects stored in nested modules and packages.',
        'Recognize name collisions caused by importing objects with identical names from different modules.',
      ],
    },
    {
      id: '1.1.2',
      title: 'Inspect module contents and resolve module search paths',
      subpoints: [
        'Use the `dir()` function to inspect names available in a module or other object.',
        'Interpret the list of attributes, functions, classes, and other names returned by `dir()`.',
        'Explain how Python searches for a module during an import operation.',
        'Inspect the module search path using the `sys.path` variable.',
        'Explain how the current directory, standard library, installed packages, and configured paths affect module discovery.',
        'Modify `sys.path` for the current process when a valid use case requires an additional module location.',
        'Recognize import failures caused by incorrect module names, package structures, or search paths.',
      ],
    },
    {
      id: '1.2.1',
      title: 'Create and use user-defined modules',
      subpoints: [
        'Create reusable modules containing functions, classes, constants, and other objects.',
        'Import and use objects defined in a user-created module.',
        'Use `__name__` and the `if __name__ == "__main__":` pattern appropriately.',
        'Explain the purpose of the `__pycache__` directory and compiled bytecode files.',
        sub('Recognize basic module naming conflicts and circular import problems.', ['31-04']),
      ],
    },
    {
      id: '1.2.2',
      title: 'Create and organize Python packages',
      subpoints: [
        'Explain why related modules are grouped into packages.',
        'Create regular and nested packages using an appropriate directory structure.',
        'Explain the role of the `__init__.py` file.',
        'Import modules and objects from packages using qualified names.',
        'Recognize package import errors caused by incorrect structure or qualification.',
      ],
    },
    {
      id: '1.3.1',
      title: 'Manage external packages and project dependencies',
      exams: ['31-04'],
      subpoints: [
        'Explain the purpose of PyPI and distinguish external packages from standard-library and local modules.',
        'Install, list, and remove packages using `pip` and `python -m pip`.',
        'Record dependencies and version requirements in `requirements.txt`.',
        'Install project dependencies from a requirements file and explain how this supports reproducible environments.',
      ],
    },
  ],
  '2': [
    {
      id: '2.1.1',
      title: 'Handle exception types and inspect exception objects',
      subpoints: [
        'Order `except` branches from more specific to more general exception classes.',
        'Handle multiple exception types in a single `except` branch using a tuple.',
        'Capture an exception object using `except ... as`.',
        'Access information provided by a captured exception object.',
        'Analyze which `except` branch handles a given exception.',
      ],
    },
    {
      id: '2.1.2',
      title: 'Control exception-handling flow with `else` and `finally`',
      subpoints: [
        'Use `else` to execute code when the `try` block completes successfully.',
        'Use `finally` to execute code regardless of whether an exception occurs.',
        'Distinguish between the roles of `try`, `except`, `else`, and `finally`.',
        'Combine `try`, `except`, `else`, and `finally` in a structured exception-handling statement.',
        'Trace exception-handling flow for handled and unhandled exceptions.',
      ],
    },
    {
      id: '2.1.3',
      title: "Analyze Python's exception hierarchy and exception objects",
      subpoints: [
        'Explain how exception classes are organized through inheritance.',
        'Distinguish between `BaseException`, `Exception`, and selected subclasses.',
        'Explain how superclass handlers can catch subclass exceptions.',
        'Inspect exception information using the `args` property.',
      ],
    },
    {
      id: '2.1.4',
      title: 'Raise and propagate exceptions',
      subpoints: [
        'Raise an exception explicitly using `raise`.',
        'Re-raise the currently handled exception using a bare `raise` statement.',
        'Distinguish between re-raising an exception and explicitly raising a captured exception.',
        'Explain how unhandled exceptions propagate through function calls.',
        'Trace exception propagation across multiple function boundaries.',
      ],
    },
    {
      id: '2.2.1',
      title: 'Define and integrate custom exception classes',
      subpoints: [
        'Define custom exceptions by inheriting from `Exception` or another appropriate class.',
        'Raise and handle custom exceptions for application-specific conditions.',
        'Initialize custom exceptions with useful explanatory information.',
        'Organize related custom exceptions into an inheritance hierarchy.',
      ],
    },
  ],
  '3': [
    {
      id: '3.1.1',
      title: 'Work with character encoding and Unicode code points',
      subpoints: [
        'Describe the purpose and limitations of ASCII, the role of Unicode, and how UTF-8 represents code points using a variable number of bytes.',
        'Distinguish between Python `str` objects and binary data represented by bytes.',
        'Use `ord()` and `chr()` to convert between characters and Unicode code points.',
      ],
    },
    {
      id: '3.2.1',
      title: 'Analyze string immutability and comparison behavior',
      subpoints: [
        'Explain how string immutability affects assignment, slicing, concatenation, repetition, and method calls.',
        'Trace expressions that create new string objects from existing string values.',
        'Compare strings using equality and relational operators.',
        'Explain how Unicode code points and letter case affect string equality and lexicographical ordering.',
        'Analyze the results of combined string operations and comparisons.',
      ],
    },
    {
      id: '3.2.2',
      title: 'Classify and validate string contents using `is...()` methods',
      subpoints: [
        'Distinguish between decimal, digit, numeric, alphabetic, alphanumeric, whitespace, and case-related checks.',
        'Use methods such as `isalnum()`, `isalpha()`, `isdigit()`, `islower()`, `isspace()`, and `isupper()`.',
        'Combine multiple classification checks in Boolean expressions.',
      ],
    },
    {
      id: '3.2.3',
      title: 'Analyze string search and ordering behavior',
      subpoints: [
        'Locate substrings using `index()`, `find()`, `rindex()`, and `rfind()`.',
        'Compare the return values and exceptions produced when a searched substring is absent.',
        'Use optional start and stop arguments to limit string searches.',
        sub('Use `count()`, `startswith()`, and `endswith()` to analyze occurrences and boundary patterns.', ['31-04']),
        'Use `sorted()` to order string characters.',
      ],
    },
  ],
  '4': [
    {
      id: '4.1.1',
      title: 'Explain the fundamental principles of object-oriented programming',
      subpoints: [
        'Explain the four pillars of OOP: abstraction, encapsulation, inheritance, and polymorphism.',
        'Explain how abstraction hides unnecessary implementation details.',
        'Explain how encapsulation organizes and protects related data and behavior.',
        'Explain how inheritance supports specialization and code reuse.',
        'Explain how polymorphism allows different objects to provide different implementations of the same behavior.',
        'Explain how object-oriented design supports reuse, specialization, and maintainability.',
      ],
    },
    {
      id: '4.1.2',
      title: 'Identify class components and object relationships in Python code',
      subpoints: [
        'Define classes, objects, attributes, methods, state, and behavior.',
        'Distinguish between a class and an instance of that class.',
        'Distinguish between references to classes and references to objects.',
        'Distinguish between class attributes and instance attributes.',
        'Trace relationships between classes, instances, superclasses, and subclasses.',
      ],
    },
    {
      id: '4.2.1',
      title: 'Create and use instance and class variables',
      subpoints: [
        'Declare class variables and initialize instance variables.',
        'Distinguish between shared class data and instance-specific data.',
        'Access and update class and instance variables appropriately.',
        'Explain how instance attributes can hide class attributes with the same name.',
        'Trace values across multiple instances of the same class.',
      ],
    },
    {
      id: '4.2.2',
      title: 'Inspect namespaces and apply name mangling',
      subpoints: [
        'Inspect class and instance namespaces using the `__dict__` property.',
        'Use double-leading-underscore names to trigger name mangling.',
        'Explain how name mangling helps prevent accidental naming collisions.',
        'Recognize that name mangling does not provide strict private access.',
      ],
    },
    {
      id: '4.3.1',
      title: 'Define and invoke instance methods',
      subpoints: [
        'Declare instance methods using `self` as the conventional name for the first parameter referring to the instance.',
        'Access and modify object state through `self`.',
        'Pass additional arguments to methods.',
        'Invoke methods through objects and trace how Python supplies the instance reference.',
        'Override `__str__()` to provide a human-readable object representation.',
        'Recognize errors caused by incorrect method signatures.',
      ],
    },
    {
      id: '4.4.1',
      title: 'Inspect objects and classes using introspection',
      subpoints: [
        'Explain the purpose of introspection.',
        'Use `hasattr()` with an attribute name provided as a string to determine whether an object or class provides that attribute.',
        sub('Use `getattr()` with an attribute name provided as a string to retrieve selected attributes where appropriate.', ['31-04']),
        'Trace attribute lookup across an object and its class hierarchy.',
      ],
    },
    {
      id: '4.4.2',
      title: 'Discover class metadata and inheritance information',
      subpoints: [
        'Use `__name__` to retrieve the definition names of functions, classes, and modules.',
        'Use `__module__` to identify the module in which a class was defined.',
        'Use `__bases__` to inspect direct base classes.',
        'Interpret class metadata when analyzing class relationships.',
      ],
    },
    {
      id: '4.5.1',
      title: 'Build class hierarchies using single inheritance',
      subpoints: [
        'Define subclasses that inherit from a superclass.',
        'Access and specialize inherited attributes and methods.',
        'Override inherited methods.',
        'Invoke superclass behavior using `super()`.',
        'Trace method calls across a superclass-subclass relationship.',
      ],
    },
    {
      id: '4.5.2',
      title: 'Apply multiple inheritance and resolve diamond-shaped hierarchies',
      subpoints: [
        'Define classes that inherit from multiple base classes.',
        'Explain how method resolution order (MRO) determines attribute and method lookup.',
        'Recognize diamond-shaped inheritance hierarchies.',
        'Trace which method implementation is selected according to the MRO when multiple parent classes define methods with the same name.',
        'Use `super()` appropriately in cooperative multiple-inheritance designs.',
      ],
    },
    {
      id: '4.5.3',
      title: 'Use type and identity checks in polymorphic code',
      subpoints: [
        'Use `isinstance()` to test whether an object belongs to a class or subclass.',
        'Distinguish between object identity and value equality using `is` and `is not`.',
        'Explain polymorphism through compatible behavior across different object types.',
      ],
    },
    {
      id: '4.6.1',
      title: 'Construct and initialize class instances',
      subpoints: [
        'Define initializers using `__init__()`.',
        'Accept initialization arguments and assign them to instance attributes.',
        'Provide default values for optional initialization data.',
        'Invoke superclass initializers using `super().__init__()`.',
        'Trace initialization through a simple inheritance hierarchy.',
      ],
    },
    {
      id: '4.6.2',
      title: 'Use flexible and safe initialization patterns',
      subpoints: [
        'Use keyword arguments to make initialization calls clearer and less error-prone.',
        'Provide sensible default values to allow partial initialization.',
        'Validate initialization arguments inside `__init__()` and raise appropriate exceptions.',
        sub('Explain why mutable default arguments (e.g., lists, dicts) should not be passed as initializer parameters.', ['31-04']),
      ],
    },
  ],
  '5': [
    {
      id: '5.1.1',
      title: 'Build and filter data structures using comprehensions',
      subpoints: [
        'Construct list, set, and dictionary comprehensions.',
        'Transform source values using expressions.',
        'Filter source values using `if` clauses.',
        'Use conditional expressions within comprehensions.',
      ],
    },
    {
      id: '5.1.2',
      title: 'Construct and interpret nested comprehensions',
      subpoints: [
        'Use multiple `for` clauses within a comprehension.',
        'Process nested and multidimensional collections.',
        'Create nested or flattened results using comprehensions.',
        'Trace the order of iteration and filtering in nested comprehensions.',
        sub('Explain how to flatten a list of lists using the unpacking feature.', ['31-04']),
      ],
    },
    {
      id: '5.2.1',
      title: 'Perform structural pattern matching with `match-case`',
      exams: ['31-04'],
      subpoints: [
        'Use a match statement to compare a value against multiple patterns.',
        'Define individual alternatives using case clauses.',
        'Use a default case to handle unmatched values.',
        'Explain how `match-case` differs from an `if-elif-else` structure',
      ],
    },
    {
      id: '5.2.2',
      title: 'Use `else` clauses with loops',
      exams: ['31-04'],
      subpoints: [
        'Use a `while-else` structure.',
        'Use a `for-else` structure.',
        "Explain when a loop's `else` block is executed.",
        'Select appropriate use cases for loop `else` clauses',
      ],
    },
    {
      id: '5.3.1',
      title: 'Define and use lambda functions',
      subpoints: [
        'Define lambda functions using a single expression.',
        'Pass arguments to lambdas and use their implicitly returned results.',
        'Store, invoke, and pass lambda functions as objects.',
        'Recognize when a named function is clearer than a lambda.',
      ],
    },
    {
      id: '5.3.2',
      title: 'Transform and filter iterable data using `map()` and `filter()`',
      subpoints: [
        'Use `map()` with named functions or lambdas to transform iterable data.',
        'Use `filter()` with named functions or lambdas to select values.',
        'Explain that `map()` and `filter()` return iterators in Python 3.',
        'Convert iterator results into collections when required.',
      ],
    },
    {
      id: '5.3.3',
      title: 'Define and use closures',
      subpoints: [
        'Define functions inside other functions.',
        'Return inner functions from enclosing functions.',
        'Explain how closures retain access to names from enclosing scopes.',
        'Create simple function factories using captured values.',
        'Recognize practical uses of closures for configuration and specialized behavior.',
      ],
    },
    {
      id: '5.4.1',
      title: 'Explain Python input/output terminology and modes',
      subpoints: [
        'Define streams, file handles, input, and output.',
        'Identify `sys.stdin`, `sys.stdout`, and `sys.stderr`.',
        'Distinguish between text and binary modes.',
        'Recognize common file modes, including `r`, `w`, `a`, `x`, `b`, `t`, and `+`.',
        'Select appropriate access modes for stated file operations.',
      ],
    },
    {
      id: '5.4.2',
      title: 'Perform text and binary file operations safely',
      subpoints: [
        'Open files using appropriate modes and manage them safely using `with`.',
        'Read file data using `read()`, `readline()`, and `readlines()`.',
        'Write text or binary data using `write()`.',
        'Create and use `bytearray` objects as mutable binary buffers.',
        'Handle common file-related exceptions.',
      ],
    },
    {
      id: '5.4.3',
      title: 'Navigate and manipulate the filesystem using pathlib',
      exams: ['31-04'],
      subpoints: [
        'Create and combine `Path` objects representing files and directories.',
        'Distinguish between relative and absolute paths.',
        'Navigate directory contents using `iterdir()`.',
        'Read and write text using `read_text()` and `write_text()`.',
        'Read and write binary data using `read_bytes()` and `write_bytes()`.',
      ],
    },
  ],
  '6': [
    {
      id: '6.1.1',
      title: 'Apply unit testing concepts using test cases and assertions',
      exams: ['31-04'],
      subpoints: [
        'Explain the purpose of unit testing and define terms such as unit test, test case, test suite, expected result, and actual result.',
        'Design repeatable test cases for individual functions or classes using typical, boundary, and invalid input values.',
        'Use `assert` statements to compare actual results with expected results and verify internal program invariants.',
        'Explain the importance of test isolation and recognize that one unit test should focus on a specific behavior.',
        'Interpret passed and failed tests, and rerun relevant tests after code changes to detect regressions.',
      ],
    },
    {
      id: '6.1.2',
      title: 'Debug Python programs and identify the causes of defects',
      exams: ['31-04'],
      subpoints: [
        'Distinguish between syntax errors, runtime errors, and logic errors.',
        'Read error messages and tracebacks to identify the location and likely cause of a problem.',
        'Use diagnostic output and step-by-step tracing to follow program execution.',
        'Inspect variable values, expressions, function calls, and control flow while debugging.',
        'Correct the underlying defect and rerun relevant test cases to verify the solution.',
      ],
    },
    {
      id: '6.2.1',
      title: 'Coordinate development work using shared repositories and version control',
      exams: ['31-04'],
      subpoints: [
        'Explain how shared repositories support collaborative Python development.',
        'Use branches to isolate changes and support parallel development.',
        'Use commits and clear commit messages to record meaningful development changes.',
        'Use pull or merge requests to propose and integrate changes into shared branches.',
        'Recognize common causes of merge conflicts and coordinate changes to shared code.',
        'Resolve or prevent conflicts by reviewing concurrent changes and communicating with other contributors.',
      ],
    },
    {
      id: '6.2.2',
      title: 'Communicate, review, and validate changes in collaborative development workflows',
      exams: ['31-04'],
      subpoints: [
        'Use issue descriptions, task records, and project documentation to communicate requirements, defects, progress, and development decisions.',
        'Participate in code reviews by examining proposed changes and providing specific, constructive feedback.',
        'Respond to review feedback by clarifying decisions, revising code where appropriate, and documenting resolutions.',
        'Explain how automated tests help validate changes made by multiple contributors.',
        'Explain how continuous integration provides consistent automated checks for shared code.',
        'Use review results and automated test feedback to decide whether a change is ready to be merged.',
      ],
    },
    {
      id: '6.3.1',
      title: 'Use AI-assisted tools to generate and improve Python code',
      exams: ['31-04'],
      subpoints: [
        'Provide clear requirements, relevant context, examples, and constraints when requesting AI assistance.',
        'Use AI-assisted tools to draft, explain, complete, refactor, document, and test Python code.',
        'Evaluate AI-generated suggestions against the stated task and development requirements.',
        'Refine prompts or provide additional context when generated output is incomplete, incorrect, or unsuitable.',
        'Use AI assistance to explore alternative implementations and improve code readability and maintainability.',
      ],
    },
    {
      id: '6.3.2',
      title: 'Validate and use AI-generated Python code responsibly',
      exams: ['31-04'],
      subpoints: [
        'Apply a human-in-the-loop (HITL) approach by reviewing, validating, and approving AI-generated outputs before use.',
        'Review generated code for correctness, readability, maintainability, security, and compliance with requirements.',
        'Execute and test generated code before incorporating it into a project.',
        'Verify that referenced modules, functions, methods, APIs, and other technical claims actually exist and behave as expected.',
        'Protect passwords, credentials, personal data, proprietary code, and other sensitive information when using AI-assisted tools.',
        'Retain human responsibility for approving the final implementation and for the consequences of using AI-generated code.',
      ],
    },
  ],
  // Extras: topics in PCAP-31-03 but not in PCAP-31-04. Written for this app
  // (not verbatim); `source` names the 31-03 objectives they come from.
  x: [
    {
      id: 'x.1',
      title: 'Perform evaluations using the `math` module',
      exams: ['31-03'],
      source: 'PCAP-31-03 1.2',
      subpoints: [
        'Round values with `ceil()`, `floor()`, and `trunc()`, including negative values.',
        'Calculate factorials with `factorial()`.',
        'Calculate square roots and hypotenuses with `sqrt()` and `hypot()`.',
        'Recognize the result types and the errors these functions produce.',
      ],
    },
    {
      id: 'x.2',
      title: 'Generate random values using the `random` module',
      exams: ['31-03'],
      source: 'PCAP-31-03 1.3',
      subpoints: [
        'Generate pseudorandom floating-point values with `random()`.',
        'Make results repeatable with `seed()`.',
        'Select one element with `choice()` and several unique elements with `sample()`.',
        'Recognize the errors `choice()` and `sample()` raise for invalid arguments.',
      ],
    },
    {
      id: 'x.3',
      title: 'Discover host platform properties using the `platform` module',
      exams: ['31-03'],
      source: 'PCAP-31-03 1.4',
      subpoints: [
        'Describe the host with `platform()`, `system()`, `version()`, `machine()`, and `processor()`.',
        'Identify the Python implementation and version with `python_implementation()` and `python_version_tuple()`.',
        'Recognize the types of values these functions return.',
      ],
    },
    {
      id: 'x.4',
      title: 'Hide module members and prepare modules to run as scripts',
      exams: ['31-03'],
      source: 'PCAP-31-03 1.5',
      subpoints: [
        'Mark module variables as private by convention with a leading underscore.',
        'Explain which names `from ... import *` imports, including the effect of `__all__`.',
        'Recognize the shebang line and the module docstring at the top of a module.',
      ],
    },
    {
      id: 'x.5',
      title: 'Check assumptions using the `assert` statement',
      exams: ['31-03'],
      source: 'PCAP-31-03 2.1',
      subpoints: [
        'Use `assert` with a condition and an optional message.',
        'Recognize that a failed assertion raises `AssertionError`.',
        'Handle `AssertionError` and explain when assertions are appropriate.',
      ],
    },
    {
      id: 'x.6',
      title: 'Process strings using `split()`, `join()`, and `strip()`',
      exams: ['31-03'],
      source: 'PCAP-31-03 3.3',
      subpoints: [
        'Split strings into lists with `split()`, with and without a separator.',
        'Join a list of strings with `join()` and recognize the `TypeError` for non-strings.',
        'Remove surrounding characters with `strip()`, `lstrip()`, and `rstrip()`.',
        'Trace chains of string method calls.',
      ],
    },
    {
      id: 'x.7',
      title: 'Use escape sequences, string iteration, and membership tests',
      exams: ['31-03'],
      source: 'PCAP-31-03 3.1, 3.2',
      subpoints: [
        'Use escape sequences such as `\\n`, `\\t`, `\\\\`, and `\\\'` in string literals.',
        'Iterate over the characters of a string.',
        'Test substrings with the membership operators `in` and `not in`.',
      ],
    },
    {
      id: 'x.8',
      title: 'Manage streams with `open()` and `close()` and diagnose errors with `errno`',
      exams: ['31-03'],
      source: 'PCAP-31-03 5.5',
      subpoints: [
        'Open and close streams explicitly with `open()` and `close()`.',
        'Inspect the `errno` attribute of an `OSError`.',
        'Compare error numbers with constants from the `errno` module, such as `errno.ENOENT` and `errno.EEXIST`.',
      ],
    },
  ],
}

export const GROUPS: Record<string, string> = {
  '1.1': 'Import and Use Modules and Packages',
  '1.2': 'User-Defined Modules and Packages',
  '1.3': 'External Package Management',
  '2.1': 'Advanced Exception Handling',
  '2.2': 'User-Defined Exceptions',
  '3.1': 'Character Encoding and Text Representation',
  '3.2': 'String Analysis, Validation, and Search',
  '4.1': 'Object-Oriented Foundations',
  '4.2': 'Class and Object Properties',
  '4.3': 'Methods',
  '4.4': 'Class Introspection',
  '4.5': 'Inheritance and Polymorphism',
  '4.6': 'Object Initialization',
  '5.1': 'Comprehensions',
  '5.2': 'Advanced Control Flow Constructs',
  '5.3': 'Lambda Functions and Closures',
  '5.4': 'File I/O and Filesystem Operations',
  '6.1': 'Testing and Debugging',
  '6.2': 'Teamwork and Collaboration',
  '6.3': 'AI-Assisted Development',
  x: 'PCAP-31-03 extras',
}

export const OBJECTIVES: Objective[] = Object.entries(RAW).flatMap(([sectionId, list]) =>
  list.map((o) => ({
    id: o.id,
    sectionId,
    groupId: sectionId === 'x' ? 'x' : o.id.split('.').slice(0, 2).join('.'),
    title: o.title,
    exams: o.exams,
    source: o.source,
    subpoints: o.subpoints.map((s, i) => {
      const [text, exams] = typeof s === 'string' ? [s, undefined] : s
      return { id: `${o.id}.${i + 1}`, text, ...(exams && { exams }) }
    }),
  })),
)

export const OBJECTIVE_BY_ID: ReadonlyMap<string, Objective> = new Map(OBJECTIVES.map((o) => [o.id, o]))

export const SUBPOINT_BY_ID: ReadonlyMap<string, Subpoint> = new Map(
  OBJECTIVES.flatMap((o) => o.subpoints.map((s) => [s.id, s] as const)),
)

export const CORE_OBJECTIVES = OBJECTIVES.filter((o) => o.sectionId !== 'x')
export const EXTRA_OBJECTIVES = OBJECTIVES.filter((o) => o.sectionId === 'x')

const examsOf = (o: { exams?: ExamId[] }): readonly ExamId[] => o.exams ?? EXAM_IDS

export const objectiveInExam = (o: Objective, exam: ExamId) => examsOf(o).includes(exam)

/** A sub-point belongs to an exam when both it and its objective do. */
export const subpointInExam = (subpointId: string, exam: ExamId) => {
  const objective = OBJECTIVE_BY_ID.get(subpointId.split('.').slice(0, -1).join('.'))
  const subpoint = SUBPOINT_BY_ID.get(subpointId)
  return !!objective && !!subpoint && objectiveInExam(objective, exam) && examsOf(subpoint).includes(exam)
}

const ids = (sectionId: string) => OBJECTIVES.filter((o) => o.sectionId === sectionId).map((o) => o.id)

// 31-03 sections: the matching 31-04 objectives that 31-03 also covers, plus the extras.
const block = (n: string, extras: string[]) =>
  [...ids(n).filter((id) => objectiveInExam(OBJECTIVE_BY_ID.get(id)!, '31-03')), ...extras]

export const EXAM_PROFILES: Record<ExamId, ExamProfile> = {
  '31-04': {
    id: '31-04',
    name: 'PCAP-31-04',
    syllabusUrl: 'https://pythoninstitute.org/pcap-exam-syllabus',
    items: 42,
    minutes: 65,
    passPercent: 72,
    sections: [
      { id: '1', title: 'Modules and Packages', weight: 12, items: 5, objectiveIds: ids('1') },
      { id: '2', title: 'Exceptions', weight: 12, items: 5, objectiveIds: ids('2') },
      { id: '3', title: 'Strings', weight: 9.5, items: 4, objectiveIds: ids('3') },
      { id: '4', title: 'Object-Oriented Programming', weight: 28.5, items: 12, objectiveIds: ids('4') },
      { id: '5', title: 'Advanced Python Constructs and I/O', weight: 24, items: 10, objectiveIds: ids('5') },
      { id: '6', title: 'Testing, Debugging, Collaborative Development, and AI Assistance', weight: 14, items: 6, objectiveIds: ids('6') },
    ],
  },
  '31-03': {
    id: '31-03',
    name: 'PCAP-31-03',
    syllabusUrl: 'https://pythoninstitute.org/pcap-31-03-exam-syllabus',
    items: 40,
    minutes: 65,
    passPercent: 70,
    sections: [
      { id: '1', title: 'Modules and Packages', weight: 12, items: 6, objectiveIds: block('1', ['x.1', 'x.2', 'x.3', 'x.4']) },
      { id: '2', title: 'Exceptions', weight: 14, items: 5, objectiveIds: block('2', ['x.5']) },
      { id: '3', title: 'Strings', weight: 18, items: 8, objectiveIds: block('3', ['x.6', 'x.7']) },
      { id: '4', title: 'Object-Oriented Programming', weight: 34, items: 12, objectiveIds: block('4', []) },
      { id: '5', title: 'Miscellaneous (List Comprehensions, Lambdas, Closures, I/O)', weight: 22, items: 9, objectiveIds: block('5', ['x.8']) },
    ],
  },
}

/** Question-bank target per objective: 12 for core objectives, 9 for the extras. */
export const questionTarget = (o: Objective) => (o.sectionId === 'x' ? 9 : 12)

/** Retirement date of PCAP-31-03 (last day it can be taken). */
export const PCAP_31_03_SUNSET = '2027-11-30'

/**
 * Mock-exam length for the 31-04 track. With the extras toggle on, one item per
 * extra objective is added and the time scales at the real exam's pace.
 */
export function mockShape(exam: ExamId, includeExtras: boolean) {
  const profile = EXAM_PROFILES[exam]
  if (exam === '31-03' || !includeExtras) return { items: profile.items, minutes: profile.minutes }
  const items = profile.items + EXTRA_OBJECTIVES.length
  return { items, minutes: Math.round((profile.minutes * items) / profile.items) }
}
