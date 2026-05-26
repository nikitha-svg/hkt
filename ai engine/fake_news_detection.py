reports = [
    "Flood in city",
    "Fake alien attack"
]

for report in reports:
    if "alien" in report:
        print(report, "=> FAKE")
    else:
        print(report, "=> GENUINE")