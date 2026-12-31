const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new PrismaClient();

const topics = [
  ["Arrays","arrays"],["Strings","strings"],["Searching","searching"],["Sorting","sorting"],
  ["Hashing","hashing"],["Recursion","recursion"],["Backtracking","backtracking"],
  ["Linked Lists","linked-lists"],["Stacks","stacks"],["Queues","queues"],
  ["Trees","trees"],["Binary Search Trees","binary-search-trees"],["Heaps","heaps"],
  ["Graphs","graphs"],["Greedy Algorithms","greedy-algorithms"],["Dynamic Programming","dynamic-programming"],
  ["Tries","tries"],["Bit Manipulation","bit-manipulation"]
];

const problems = [
  {
    title: "Two Sum",
    slug: "two-sum",
    difficulty: "EASY",
    topics: ["Arrays","Hashing"],
    statement: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nReturn the answer as two space-separated indices in increasing order.",
    constraints: "2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nExactly one valid answer exists.",
    inputFormat: "First line: space-separated integers (the array)\nSecond line: target integer",
    outputFormat: "Two space-separated indices (i j)",
    hints: ["A brute force solution checks every pair.", "Can you use a hash map to remember values you have seen?"],
    editorial: "Scan the array once. For each value x at index i, compute need = target - x. If need is already in the map, return its index and i. Otherwise store x -> i. Time O(n), space O(n).",
    starterCode: {
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Input: first line = array values, second line = target\n    // Output: two indices i j\n    ios::sync_with_stdio(false);\n    cin.tie(NULL);\n    \n    string line;\n    getline(cin, line);\n    vector<int> nums;\n    stringstream ss(line);\n    int x;\n    while (ss >> x) nums.push_back(x);\n    int target;\n    cin >> target;\n\n    // TODO: solve\n    unordered_map<int,int> mp;\n    for (int i = 0; i < (int)nums.size(); i++) {\n        int need = target - nums[i];\n        if (mp.count(need)) {\n            cout << mp[need] << \" \" << i;\n            return 0;\n        }\n        mp[nums[i]] = i;\n    }\n    return 0;\n}",
      python: "import sys\n\ndef solve():\n    data = sys.stdin.read().strip().split()\n    if not data: return\n    # last value is target, rest are nums\n    nums = list(map(int, data[:-1]))\n    target = int(data[-1])\n    seen = {}\n    for i, n in enumerate(nums):\n        need = target - n\n        if need in seen:\n            print(seen[need], i)\n            return\n        seen[n] = i\n\nif __name__ == '__main__':\n    solve()",
      java: "import java.util.*;\nimport java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));\n        String line = br.readLine();\n        if (line == null) return;\n        String[] parts = line.trim().split(\"\\\\s+\");\n        int[] nums = new int[parts.length];\n        for (int i = 0; i < parts.length; i++) nums[i] = Integer.parseInt(parts[i]);\n        String tLine = br.readLine();\n        int target = Integer.parseInt(tLine.trim());\n        Map<Integer,Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int need = target - nums[i];\n            if (map.containsKey(need)) {\n                System.out.print(map.get(need) + \" \" + i);\n                return;\n            }\n            map.put(nums[i], i);\n        }\n    }\n}"
    },
    testCases: [
      { input: "2 7 11 15\n9", expectedOutput: "0 1", isSample: true },
      { input: "3 2 4\n6", expectedOutput: "1 2", isSample: true },
      { input: "3 3\n6", expectedOutput: "0 1", isSample: false }
    ]
  },
  {
    title: "Valid Parentheses",
    slug: "valid-parentheses",
    difficulty: "EASY",
    topics: ["Stacks","Strings"],
    statement: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nA string is valid if open brackets are closed by the same type of brackets and in the correct order.\n\nOutput \"true\" or \"false\".",
    constraints: "1 <= s.length <= 10^4\ns consists of parentheses only '()[]{}'.",
    inputFormat: "A single line containing the string s.",
    outputFormat: "true or false",
    hints: ["Use a stack.", "When you see a closing bracket, check the top of the stack."],
    editorial: "Push opening brackets onto a stack. For each closing bracket, ensure stack is non-empty and top matches; then pop. Valid if stack is empty at end.",
    starterCode: {
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n    string s; \n    if(!(cin>>s)) return 0;\n    stack<char> st;\n    unordered_map<char,char> m={{')','('},{']','['},{'}','{'}};\n    for(char c: s){\n        if(m.count(c)){\n            if(st.empty()||st.top()!=m[c]){cout<<\"false\"; return 0;}\n            st.pop();\n        } else st.push(c);\n    }\n    cout << (st.empty()?\"true\":\"false\");\n    return 0;\n}",
      python: "import sys\ns=sys.stdin.read().strip()\nstack=[]\nm={')':'(',']':'[','}':'{'}\nok=True\nfor c in s:\n    if c in m:\n        if not stack or stack[-1]!=m[c]:\n            ok=False; break\n        stack.pop()\n    else:\n        stack.append(c)\nprint('true' if ok and not stack else 'false')",
      java: "import java.util.*;\nimport java.io.*;\npublic class Main{\n  public static void main(String[] args)throws Exception{\n    BufferedReader br=new BufferedReader(new InputStreamReader(System.in));\n    String s=br.readLine(); if(s==null) return; s=s.trim();\n    Stack<Character> st=new Stack<>();\n    Map<Character,Character> m=new HashMap<>();\n    m.put(')','('); m.put(']','['); m.put('}','{');\n    for(char c: s.toCharArray()){\n      if(m.containsKey(c)){\n        if(st.isEmpty()||st.peek()!=m.get(c)){System.out.print(\"false\"); return;}\n        st.pop();\n      } else st.push(c);\n    }\n    System.out.print(st.isEmpty()?\"true\":\"false\");\n  }\n}"
    },
    testCases: [
      { input: "()[]{}", expectedOutput: "true", isSample: true },
      { input: "(]", expectedOutput: "false", isSample: true },
      { input: "([{}])", expectedOutput: "true", isSample: false },
      { input: "(", expectedOutput: "false", isSample: false }
    ]
  },
  {
    title: "Binary Search",
    slug: "binary-search",
    difficulty: "EASY",
    topics: ["Searching","Arrays"],
    statement: "Given a sorted array of integers nums and a target, return the index of target if it exists. Otherwise return -1.",
    constraints: "1 <= nums.length <= 10^5\n-10^9 <= nums[i], target <= 10^9\nnums is sorted in ascending order.",
    inputFormat: "First line: sorted space-separated integers\nSecond line: target",
    outputFormat: "Index of target or -1",
    hints: ["Compare target with middle element.", "Discard half of the search space each step."],
    editorial: "Classic binary search. Maintain lo/hi bounds; check mid. O(log n).",
    starterCode: {
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n  string line; getline(cin,line);\n  vector<int> nums; stringstream ss(line); int x; while(ss>>x) nums.push_back(x);\n  int target; cin>>target;\n  int lo=0,hi=(int)nums.size()-1,ans=-1;\n  while(lo<=hi){int mid=lo+(hi-lo)/2; if(nums[mid]==target){ans=mid;break;} else if(nums[mid]<target) lo=mid+1; else hi=mid-1;}\n  cout<<ans;\n  return 0;\n}",
      python: "import sys\ndata=sys.stdin.read().strip().split()\nnums=list(map(int,data[:-1])); target=int(data[-1])\nlo,hi=0,len(nums)-1; ans=-1\nwhile lo<=hi:\n    mid=(lo+hi)//2\n    if nums[mid]==target: ans=mid; break\n    elif nums[mid]<target: lo=mid+1\n    else: hi=mid-1\nprint(ans)",
      java: "import java.util.*; import java.io.*;\npublic class Main{ public static void main(String[] args)throws Exception{\n BufferedReader br=new BufferedReader(new InputStreamReader(System.in));\n String[] p=br.readLine().trim().split(\"\\\\s+\"); int[] nums=new int[p.length]; for(int i=0;i<p.length;i++) nums[i]=Integer.parseInt(p[i]);\n int target=Integer.parseInt(br.readLine().trim());\n int lo=0,hi=nums.length-1,ans=-1; while(lo<=hi){int mid=lo+(hi-lo)/2; if(nums[mid]==target){ans=mid;break;} else if(nums[mid]<target) lo=mid+1; else hi=mid-1;} System.out.print(ans);\n}}"
    },
    testCases: [
      { input: "-1 0 3 5 9 12\n9", expectedOutput: "4", isSample: true },
      { input: "-1 0 3 5 9 12\n2", expectedOutput: "-1", isSample: true },
      { input: "5\n5", expectedOutput: "0", isSample: false }
    ]
  },
  {
    title: "Maximum Subarray",
    slug: "maximum-subarray",
    difficulty: "MEDIUM",
    topics: ["Arrays","Dynamic Programming","Greedy Algorithms"],
    statement: "Given an integer array nums, find the subarray with the largest sum and return its sum.",
    constraints: "1 <= nums.length <= 10^5\n-10^4 <= nums[i] <= 10^4",
    inputFormat: "A single line of space-separated integers.",
    outputFormat: "The maximum subarray sum.",
    hints: ["Try Kadane's algorithm.", "At each index decide: extend previous subarray or start new."],
    editorial: "Kadane's algorithm tracks current sum and global max. For each num: cur = max(num, cur+num); best = max(best, cur). O(n).",
    starterCode: {
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n string line; getline(cin,line); stringstream ss(line); vector<long long> a; long long x; while(ss>>x) a.push_back(x);\n long long cur=a[0], best=a[0]; for(size_t i=1;i<a.size();i++){cur=max(a[i],cur+a[i]); best=max(best,cur);} cout<<best; return 0;\n}",
      python: "import sys\na=list(map(int,sys.stdin.read().strip().split()))\ncur=best=a[0]\nfor x in a[1:]:\n    cur=max(x,cur+x); best=max(best,cur)\nprint(best)",
      java: "import java.util.*; import java.io.*;\npublic class Main{public static void main(String[] args)throws Exception{BufferedReader br=new BufferedReader(new InputStreamReader(System.in)); String[] p=br.readLine().trim().split(\"\\\\s+\"); long cur=Long.parseLong(p[0]); long best=cur; for(int i=1;i<p.length;i++){long x=Long.parseLong(p[i]); cur=Math.max(x,cur+x); best=Math.max(best,cur);} System.out.print(best);}}"
    },
    testCases: [
      { input: "-2 1 -3 4 -1 2 1 -5 4", expectedOutput: "6", isSample: true },
      { input: "1", expectedOutput: "1", isSample: true },
      { input: "5 4 -1 7 8", expectedOutput: "23", isSample: false }
    ]
  },
  {
    title: "Reverse Linked List (Values)",
    slug: "reverse-linked-list-values",
    difficulty: "EASY",
    topics: ["Linked Lists"],
    statement: "Given a list of integers representing linked list values in order, return the values in reverse order.\n\n(This is a console-adapted version to keep the workspace language-agnostic.)",
    constraints: "0 <= n <= 10^5\n-10^9 <= value <= 10^9",
    inputFormat: "A single line of space-separated integers (or empty line for empty list).",
    outputFormat: "Reversed values space-separated (or empty output for empty list).",
    hints: ["You can reverse an array/list.", "For an actual linked list, use prev/curr pointers."],
    editorial: "For values, reverse the sequence. For a real linked list, iterate with prev/current/next pointers and reverse links in O(n).",
    starterCode: {
      cpp: "#include <bits/stdc++.h>\nusing namespace std;\nint main(){\n string line; if(!getline(cin,line)) return 0; if(line.find_first_not_of(\" \\t\\r\\n\")==string::npos) return 0;\n stringstream ss(line); vector<long long> a; long long x; while(ss>>x) a.push_back(x);\n for(int i=(int)a.size()-1;i>=0;i--){cout<<a[i]; if(i) cout<<\" \";} return 0;\n}",
      python: "import sys\nline=sys.stdin.readline()\nif not line.strip():\n    sys.exit()\narr=line.strip().split()\nprint(' '.join(reversed(arr)))",
      java: "import java.util.*; import java.io.*;\npublic class Main{public static void main(String[] args)throws Exception{BufferedReader br=new BufferedReader(new InputStreamReader(System.in)); String line=br.readLine(); if(line==null||line.trim().isEmpty()) return; String[] p=line.trim().split(\"\\\\s+\"); StringBuilder sb=new StringBuilder(); for(int i=p.length-1;i>=0;i--){sb.append(p[i]); if(i>0) sb.append(' ');} System.out.print(sb.toString());}}"
    },
    testCases: [
      { input: "1 2 3 4 5", expectedOutput: "5 4 3 2 1", isSample: true },
      { input: "2 1", expectedOutput: "1 2", isSample: false }
    ]
  }
];

async function main() {
  console.log("Seeding PREPATOR...");
  for (let i=0;i<topics.length;i++) {
    const [name, slug] = topics[i];
    await prisma.topic.upsert({ where: { slug }, update: { name, order: i }, create: { name, slug, order: i } });
  }

  for (const p of problems) {
    const created = await prisma.problem.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title, statement: p.statement, difficulty: p.difficulty,
        constraints: p.constraints, inputFormat: p.inputFormat, outputFormat: p.outputFormat,
        hints: p.hints, editorial: p.editorial, starterCode: JSON.stringify(p.starterCode),
        isPublished: true,
      },
      create: {
        title: p.title, slug: p.slug, statement: p.statement, difficulty: p.difficulty,
        constraints: p.constraints, inputFormat: p.inputFormat, outputFormat: p.outputFormat,
        hints: p.hints, editorial: p.editorial, starterCode: JSON.stringify(p.starterCode),
        isPublished: true,
      }
    });
    // reset topics
    await prisma.problemTopic.deleteMany({ where: { problemId: created.id } });
    for (const tName of p.topics) {
      const t = await prisma.topic.findUnique({ where: { name: tName } });
      if (t) await prisma.problemTopic.create({ data: { problemId: created.id, topicId: t.id } });
    }
    await prisma.testCase.deleteMany({ where: { problemId: created.id } });
    for (let i=0;i<p.testCases.length;i++) {
      const tc = p.testCases[i];
      await prisma.testCase.create({ data: { problemId: created.id, input: tc.input, expectedOutput: tc.expectedOutput, isSample: tc.isSample, order: i } });
    }
  }

  // seed assessments
  const assessment = await prisma.assessment.upsert({
    where: { slug: "quantitative-aptitude-basics" },
    update: {},
    create: {
      title: "Quantitative Aptitude Basics",
      slug: "quantitative-aptitude-basics",
      description: "A short timed assessment covering percentages, ratios, and time & work.",
      category: "QUANTITATIVE_APTITUDE",
      durationMinutes: 15,
      isPublished: true,
    }
  });
  await prisma.assessmentQuestion.deleteMany({ where: { assessmentId: assessment.id } });
  await prisma.assessmentQuestion.createMany({ data: [
    { assessmentId: assessment.id, type: "MCQ", prompt: "If a number is increased by 20% and then decreased by 20%, the net change is:", options: ["0%","4% decrease","4% increase","2% decrease"], correctAnswer: "4% decrease", explanation: "Net change = +20 + (-20) + (20*-20)/100 = -4%.", points: 1, order: 0 },
    { assessmentId: assessment.id, type: "MCQ", prompt: "The ratio 3:5 is equal to what percent?", options: ["40%","50%","60%","80%"], correctAnswer: "60%", explanation: "3/5 = 0.6 = 60%.", points: 1, order: 1 },
    { assessmentId: assessment.id, type: "MCQ", prompt: "A can do a work in 10 days and B in 15 days. Together they can do it in:", options: ["5 days","6 days","7 days","8 days"], correctAnswer: "6 days", explanation: "Work/day = 1/10 + 1/15 = 1/6, so 6 days.", points: 1, order: 2 },
  ]});

  const assessment2 = await prisma.assessment.upsert({
    where: { slug: "dbms-fundamentals" },
    update: {},
    create: { title: "DBMS Fundamentals", slug: "dbms-fundamentals", description: "Core DBMS concepts for placements.", category: "DBMS", durationMinutes: 10, isPublished: true }
  });
  await prisma.assessmentQuestion.deleteMany({ where: { assessmentId: assessment2.id } });
  await prisma.assessmentQuestion.createMany({ data: [
    { assessmentId: assessment2.id, type:"MCQ", prompt:"Which normal form removes partial dependency?", options:["1NF","2NF","3NF","BCNF"], correctAnswer:"2NF", explanation:"2NF removes partial dependencies on a composite key.", points:1, order:0 },
    { assessmentId: assessment2.id, type:"MCQ", prompt:"A primary key must be:", options:["Unique and NULL","Unique and NOT NULL","Nullable","Duplicate allowed"], correctAnswer:"Unique and NOT NULL", explanation:"Primary key uniquely identifies rows and cannot be NULL.", points:1, order:1 },
  ]});

  // interview questions
  const iqCount = await prisma.interviewQuestion.count();
  if (iqCount === 0) {
    await prisma.interviewQuestion.createMany({ data: [
      { category:"DBMS", question:"What is normalization and why is it used?", answer:"Normalization organizes data to reduce redundancy and improve integrity by decomposing tables based on functional dependencies (1NF, 2NF, 3NF, BCNF).", difficulty:"EASY" },
      { category:"OS", question:"What is a deadlock? Name the necessary conditions.", answer:"A deadlock is a state where processes wait forever for resources. Coffman conditions: mutual exclusion, hold and wait, no preemption, circular wait.", difficulty:"MEDIUM" },
      { category:"OOP", question:"Explain the four pillars of OOP.", answer:"Encapsulation, Abstraction, Inheritance, Polymorphism. They help structure code for reuse, safety, and maintainability.", difficulty:"EASY" },
      { category:"HR", question:"Tell me about yourself.", answer:"Use a concise structure: present (education/skills), past (key projects/experience), future (role you want and why). Keep it relevant and 60-90 seconds.", difficulty:"EASY" },
      { category:"DSA", question:"When would you use a hash map over an array?", answer:"When you need average O(1) lookups by key, frequency counting, or mapping relationships where indices are not natural.", difficulty:"EASY" },
    ]});
  }

  // admin user (only if env provided) - create a demo admin for local dev
  const adminEmail = "admin@prepator.local";
  const adminHash = await bcrypt.hash("Admin@12345", 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN" },
    create: { name: "PREPATOR Admin", email: adminEmail, passwordHash: adminHash, role: "ADMIN" }
  });

  console.log("Seed complete.");
  console.log("Admin (local/dev): admin@prepator.local / Admin@12345");
}

main().catch(e=>{ console.error(e); process.exit(1); }).finally(async ()=>{ await prisma.$disconnect(); });
