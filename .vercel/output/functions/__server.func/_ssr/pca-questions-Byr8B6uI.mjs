//#region node_modules/.nitro/vite/services/ssr/assets/pca-questions-Byr8B6uI.js
var version = 1;
var source = "ExamCademy";
var total = 361;
var questions = [
	{
		"id": 1,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/1-designing-for-security-and-compliance",
		"stem": "Your company has acquired a healthcare startup and must retain its customers’ medical information for up to 4 additional years, depending on when the information was created. Corporate policy requires securely retaining this data and deleting it as soon as regulations permit.\n\nWhich approach should you use?",
		"choices": [
			{
				"key": "A",
				"text": "Store the data in Google Drive and manually delete records as they expire."
			},
			{
				"key": "B",
				"text": "Anonymize the data using Sensitive Data Protection and store it indefinitely."
			},
			{
				"key": "C",
				"text": "Store the data in Cloud Storage and use lifecycle management to delete files when they expire."
			},
			{
				"key": "D",
				"text": "Store the data in Cloud Storage and run a nightly batch script that deletes all expired data."
			}
		],
		"correct": "C",
		"explanation": "Cloud Storage Object Lifecycle Management can apply automatic Delete actions when objects meet specified conditions, including an age condition measured from each object’s creation time. A lifecycle rule therefore supports retention for the required period and automated deletion when that period ends.",
		"learnMore": [{
			"title": "Object Lifecycle Management | Cloud Storage | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/storage/docs/lifecycle"
		}]
	},
	{
		"id": 2,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/2-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You analyzed TerramEarth's business requirement to reduce downtime and found that most time savings can be achieved by reducing customers' wait time for parts. You decided to focus on reducing the 3-week aggregate reporting time.\n\nWhich changes to the company's processes should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": "Migrate from CSV to binary format, migrate from FTP to SFTP transport, and develop machine learning analysis of metrics"
			},
			{
				"key": "B",
				"text": "Migrate from FTP to streaming transport, migrate from CSV to binary format, and develop machine learning analysis of metrics"
			},
			{
				"key": "C",
				"text": "Increase fleet cellular connectivity to 80%, migrate from FTP to streaming transport, and develop machine learning analysis of metrics"
			},
			{
				"key": "D",
				"text": "Migrate from FTP to SFTP transport, develop machine learning analysis of metrics, and increase dealer local inventory by a fixed factor"
			}
		],
		"correct": "B",
		"explanation": "Replacing batch FTP transfers with streaming transport makes telemetry available continuously rather than waiting for batch delivery. Using a binary format instead of CSV reduces transfer and processing overhead, while machine learning analysis can identify patterns that support faster, predictive parts decisions. Together, these changes directly reduce the aggregate-reporting delay that contributes to customer wait time for parts.",
		"learnMore": []
	},
	{
		"id": 3,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/3-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You have an application that will run on Compute Engine. You must design an architecture that accounts for a disaster recovery plan requiring the application to fail over to another region if a regional outage occurs. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy the application on two Compute Engine instances in the same project but in a different region. Use the first instance to serve traffic, and use an external Application Load Balancer to fail over to the standby instance in case of a disaster."
			},
			{
				"key": "B",
				"text": "Deploy the application on a Compute Engine instance. Use the instance to serve traffic, and use an external Application Load Balancer to fail over to an instance on your premises in case of a disaster."
			},
			{
				"key": "C",
				"text": "Deploy the application on two Compute Engine instance groups, each in the same project but in a different region. Use the first instance group to serve traffic, and use an external Application Load Balancer to fail over to the standby instance group in case of a disaster."
			},
			{
				"key": "D",
				"text": "Deploy the application on two Compute Engine instance groups, each in a separate project and a different region. Use the first instance group to serve traffic, and use an external Application Load Balancer to fail over to the standby instance group in case of a disaster."
			}
		],
		"correct": "C",
		"explanation": "A global external Application Load Balancer can distribute traffic across backend instance groups in multiple regions and automatically direct traffic to a healthy region when the primary region becomes unavailable. Using one Compute Engine instance group per region provides independent, scalable application backends for regional disaster recovery. The backend groups should be in the same project for the standard configuration.",
		"learnMore": [{
			"title": "Cloud Load Balancing overview",
			"url": "https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview"
		}, {
			"title": "Application Load Balancer overview",
			"url": "https://docs.cloud.google.com/load-balancing/docs/application-load-balancer"
		}]
	},
	{
		"id": 4,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/4-ensuring-solution-and-operations-excellence",
		"stem": "You need to create procedures for testing a disaster plan for a mission-critical application. You want to follow Google-recommended practices and use native GCP capabilities.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Infrastructure Manager to automate service provisioning. Use Activity Logs to monitor and debug your tests."
			},
			{
				"key": "B",
				"text": "Use Infrastructure Manager to automate service provisioning. Use Google Cloud Observability to monitor and debug your tests."
			},
			{
				"key": "C",
				"text": "Use gcloud scripts to automate service provisioning. Use Activity Logs to monitor and debug your tests."
			},
			{
				"key": "D",
				"text": "Use gcloud scripts to automate service provisioning. Use Google Cloud Observability to monitor and debug your tests."
			}
		],
		"correct": "B",
		"explanation": "Infrastructure Manager provides declarative automation for provisioning a repeatable recovery environment. Google Cloud Observability, formerly Stackdriver, provides integrated monitoring, logging, and debugging capabilities for observing and troubleshooting recovery tests. “Activity Logs” is not the corresponding GCP observability service.",
		"learnMore": [{
			"title": "Disaster recovery scenarios for applications",
			"url": "https://docs.cloud.google.com/architecture/dr-scenarios-for-applications?hl=en"
		}, {
			"title": "All together now: our operations products in one place",
			"url": "https://cloud.google.com/blog/products/management-tools/cloud-operations-grows-with-monitoring-logging-more"
		}]
	},
	{
		"id": 5,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/5-ensuring-solution-and-operations-excellence",
		"stem": "You have a Compute Engine application that should autoscale when total memory utilization exceeds 80%. You installed the Ops Agent and configured the autoscaling policy as follows:\n\nMetric identifier: agent.googleapis.com/memory/percent_used\n\nFilter: metric.label.state = 'used'\n\nTarget utilization level: 80\n\nTarget type: GAUGE\n\nThe application does not scale during high load. You want to fix this. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Change the Target type to DELTA_PER_MINUTE."
			},
			{
				"key": "B",
				"text": "Change the Metric identifier to agent.googleapis.com/memory/bytes_used."
			},
			{
				"key": "C",
				"text": "Change the filter to metric.label.state = 'used' AND metric.label.state = 'buffered' AND metric.label.state = 'cached' AND metric.label.state = 'slab'."
			},
			{
				"key": "D",
				"text": "Change the filter to metric.label.state = 'free' and the Target utilization to 20."
			}
		],
		"correct": "D",
		"explanation": "The agent.googleapis.com/memory/percent_used metric is broken out by state (used, buffered, cached, slab, free) whose values sum to 100%. On Linux much RAM is reported as buffered/cached, so the strictly 'used' state can stay well below 80% even under heavy load, meaning a filter of state='used' with target 80 never triggers scaling. Filtering state='free' with a target of 20 correctly scales out when free memory drops below 20% (equivalent to total utilization exceeding 80%). Option C is invalid because a single metric label cannot equal several values simultaneously (the AND filter matches nothing), and DELTA_PER_MINUTE (A) is wrong for a gauge metric.",
		"learnMore": [{
			"title": "Scale based on Monitoring metrics",
			"url": "https://docs.cloud.google.com/compute/docs/autoscaler/scaling-cloud-monitoring-metrics"
		}]
	},
	{
		"id": 6,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/6-designing-for-security-and-compliance",
		"stem": "Mountkirk Games wants to restrict the physical locations of resources to its operating Google Cloud regions. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure an organizational policy which constrains where resources can be deployed."
			},
			{
				"key": "B",
				"text": "Configure IAM conditions to limit what resources can be configured."
			},
			{
				"key": "C",
				"text": "Configure the quotas for resources in the regions not being used to 0."
			},
			{
				"key": "D",
				"text": "Configure a custom alert in Cloud Monitoring so you can disable resources as they are created in other regions."
			}
		],
		"correct": "A",
		"explanation": "An Organization Policy using the Google Cloud Platform Resource Location Restriction constraint (constraints/gcp.resourceLocations) defines the locations in which supported, location-based resources may be created. It enforces the regional restriction at resource-creation time.",
		"learnMore": [{
			"title": "Restrict resource locations",
			"url": "https://docs.cloud.google.com/organization-policy/restrict-locations"
		}]
	},
	{
		"id": 7,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/7-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company intends to migrate a multi-petabyte data set to the cloud. The data set must be available 24hrs a day. Your business analysts have experience only using a SQL interface.\n\nHow should you store the data to optimize it for ease of analysis?",
		"choices": [
			{
				"key": "A",
				"text": "Load data into Google BigQuery"
			},
			{
				"key": "B",
				"text": "Insert data into Google Cloud SQL"
			},
			{
				"key": "C",
				"text": "Put flat files into Google Cloud Storage"
			},
			{
				"key": "D",
				"text": "Stream data into Firestore in Datastore mode"
			}
		],
		"correct": "A",
		"explanation": "BigQuery is a fully managed, petabyte-scale analytics data warehouse. It supports analytic workloads over very large data sets and provides a GoogleSQL interface, allowing SQL-experienced analysts to analyze the data directly.",
		"learnMore": [{
			"title": "BigQuery documentation",
			"url": "https://docs.cloud.google.com/bigquery/docs"
		}, {
			"title": "Overview of BigQuery analytics",
			"url": "https://docs.cloud.google.com/bigquery/docs/query-overview?hl=en"
		}]
	},
	{
		"id": 8,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/8-ensuring-solution-and-operations-excellence",
		"stem": "You have a Compute Engine managed instance group that adds and removes Compute Engine instances in response to your application's load. The instances use a shutdown script to remove REDIS database entries associated with each instance. You notice that many database entries were not removed and suspect the shutdown script is the cause.\n\nYou must ensure the commands in the shutdown script execute reliably whenever an instance is shut down. You create a Cloud Run function to remove the database entries. What should you do next?",
		"choices": [
			{
				"key": "A",
				"text": "Modify the shutdown script to wait for 30 seconds before triggering the Cloud Run function."
			},
			{
				"key": "B",
				"text": "Do not use the Cloud Run function. Modify the shutdown script to restart if it has not completed in 30 seconds."
			},
			{
				"key": "C",
				"text": "Set up a Cloud Logging sink that triggers the Cloud Run function after an instance removal log message arrives in Cloud Logging."
			},
			{
				"key": "D",
				"text": "Modify the shutdown script to wait for 30 seconds and then publish a message to a Pub/Sub queue."
			}
		],
		"correct": "C",
		"explanation": "Compute Engine executes shutdown scripts on a best-effort basis, and a script can be forcibly stopped before it completes. Triggering the cleanup from an instance-removal log event moves the work outside the terminating VM, so the Cloud Run function can remove the associated Redis entries independently of shutdown-script completion. Cloud Logging sinks can route matching log entries to a destination for event-driven processing.",
		"learnMore": [{
			"title": "Run shutdown scripts",
			"url": "https://docs.cloud.google.com/compute/docs/shutdownscript"
		}, {
			"title": "Route logs to supported destinations",
			"url": "https://docs.cloud.google.com/logging/docs/export/configure_export_v2"
		}]
	},
	{
		"id": 9,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/9-ensuring-solution-and-operations-excellence",
		"stem": "You run a cluster on Kubernetes Engine (GKE) that serves a web application. Users report that a particular part of the application no longer responds. You observe that every pod in your deployment restarts after 2 seconds. The application writes logs to standard output. You need to inspect the logs to determine the cause of the issue. Which approach can you use?",
		"choices": [
			{
				"key": "A",
				"text": "Review the Cloud Logging logs for each Compute Engine instance that is serving as a node in the cluster."
			},
			{
				"key": "B",
				"text": "Review the Cloud Logging logs for the specific GKE container that is serving the unresponsive part of the application."
			},
			{
				"key": "C",
				"text": "Connect to the cluster using gcloud credentials and connect to a container in one of the pods to read the logs."
			},
			{
				"key": "D",
				"text": "Review the Serial Port logs for each Compute Engine instance that is serving as a node in the cluster."
			}
		],
		"correct": "B",
		"explanation": "GKE automatically collects workload logs written to standard output and standard error and makes them available in Cloud Logging as k8s_container logs. Reviewing the logs for the specific application container is therefore the appropriate way to diagnose an application component whose pods are repeatedly restarting.",
		"learnMore": [{
			"title": "View GKE logs",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/view-logs"
		}]
	},
	{
		"id": 10,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/10-ensuring-solution-and-operations-excellence",
		"stem": "You need to ensure application and operational reliability by enabling dependable task scheduling for compute on GCP. Following Google best practices, what should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Using the Cron service provided by App Engine, publish messages directly to a message-processing utility service running on Compute Engine instances."
			},
			{
				"key": "B",
				"text": "Using the Cron service provided by App Engine, publish messages to a Cloud Pub/Sub topic. Subscribe to that topic using a message-processing utility service running on Compute Engine instances."
			},
			{
				"key": "C",
				"text": "Using the Cron service provided by Google Kubernetes Engine (GKE), publish messages directly to a message-processing utility service running on Compute Engine instances."
			},
			{
				"key": "D",
				"text": "Using the Cron service provided by GKE, publish messages to a Cloud Pub/Sub topic. Subscribe to that topic using a message-processing utility service running on Compute Engine instances."
			}
		],
		"correct": "B",
		"explanation": "The reliable scheduling pattern for Compute Engine uses App Engine Cron Service for scheduling and Cloud Pub/Sub for asynchronous, fault-tolerant messaging. A message-processing utility running on Compute Engine subscribes to the Pub/Sub topic, allowing scheduled work to be delivered independently of individual VM availability and supporting controlled distribution to workers.",
		"learnMore": [{
			"title": "Reliable task scheduling on Google Compute Engine",
			"url": "https://cloud.google.com/blog/products/gcp/reliable-task-scheduling-on-google-compute-engine"
		}, {
			"title": "Writing and responding to Pub/Sub messages",
			"url": "https://docs.cloud.google.com/appengine/docs/standard/writing-and-responding-to-pub-sub-messages"
		}]
	},
	{
		"id": 11,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/11-designing-for-security-and-compliance",
		"stem": "Refer to the KnightMotives Automotive case study. KnightMotives wants to personalize its dealer experience for customers and has chosen to train its own AI models for personalized recommendations. The company will begin collecting personally identifiable information (PII) from customers for use as training data for the models. KnightMotives wants to ensure maximum security and worldwide compliance. You must ensure that the data is encrypted both at rest and while AI model training occurs, without affecting model accuracy. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Store the training data in BigQuery using column-level encryption. Train the model using Confidential GKE Nodes."
			},
			{
				"key": "B",
				"text": "Store the training data in BigQuery using column-level encryption Train the model on Agent Platform Workbench instances using customer-managed encryption keys."
			},
			{
				"key": "C",
				"text": "Process all data with Sensitive Data Protection’s de-identification service. Replace any PII with a random string before storing it. Train the model using Confidential GKE Nodes."
			},
			{
				"key": "D",
				"text": "Process all data with Sensitive Data Protection's de-identification service. Replace any PII with a random string before storing it. Train the model on Agent Platform Workbench instances using customer-managed encryption keys."
			}
		],
		"correct": "A",
		"explanation": "BigQuery column-level encryption protects PII at rest, while Confidential GKE Nodes use hardware-backed memory encryption to protect data in use during model training without requiring application changes that could affect model accuracy. Replacing PII with random strings can remove or distort useful personalization signals, and customer-managed encryption keys on Agent Platform Workbench protect resources at rest rather than data being processed in memory.",
		"learnMore": [{
			"title": "Encrypt workload data in-use with Confidential GKE Nodes",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/confidential-gke-nodes"
		}, {
			"title": "Confidential Computing",
			"url": "https://cloud.google.com/security/products/confidential-computing"
		}]
	},
	{
		"id": 12,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/12-designing-for-security-and-compliance",
		"stem": "Refer to the Helicopter Racing League (HRL) case study. Your team is responsible for creating a payment-card data vault for card numbers used to bill tens of thousands of viewers, merchandise consumers, and season ticket holders. You must implement a custom card-tokenization service that meets these requirements:\n\nIt must deliver low latency at minimal cost.\n\nIt must identify duplicate credit cards and must not retain plaintext card numbers.\n\nIt should support annual key rotation.\n\nWhich storage approach should you use for the tokenization service?",
		"choices": [
			{
				"key": "A",
				"text": "Store the card data in Secret Manager after running a query to identify duplicates."
			},
			{
				"key": "B",
				"text": "Encrypt the card data with a deterministic algorithm stored in Firestore using Datastore mode."
			},
			{
				"key": "C",
				"text": "Encrypt the card data with a deterministic algorithm and shard it across multiple Memorystore instances."
			},
			{
				"key": "D",
				"text": "Use column-level encryption to store the data in Cloud SQL."
			}
		],
		"correct": "B",
		"explanation": "Deterministic encryption yields the same ciphertext or token for each occurrence of the same card number, preserving referential integrity so duplicates can be identified without storing plaintext. Firestore in Datastore mode provides managed, scalable document storage with pay-per-use pricing, while Cloud KMS can maintain a scheduled annual rotation for the encryption key. Google Cloud Sensitive Data Protection documents deterministic AES-SIV encryption as preserving referential integrity for tokenization use cases.",
		"learnMore": [{
			"title": "Pseudonymization | Sensitive Data Protection",
			"url": "https://docs.cloud.google.com/sensitive-data-protection/docs/pseudonymization"
		}, {
			"title": "Firestore pricing",
			"url": "https://cloud.google.com/firestore/pricing"
		}]
	},
	{
		"id": 13,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/13-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You need to migrate Hadoop jobs for your company’s Data Science team without changing the underlying infrastructure. You want to minimize costs and the effort required to manage infrastructure. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a Managed Service for Apache Spark cluster using standard worker instances."
			},
			{
				"key": "B",
				"text": "Create a Managed Service for Apache Spark cluster using Spot VM worker instances."
			},
			{
				"key": "C",
				"text": "Manually deploy a Hadoop cluster on Compute Engine using standard instances."
			},
			{
				"key": "D",
				"text": "Manually deploy a Hadoop cluster on Compute Engine using Spot VM instances."
			}
		],
		"correct": "B",
		"explanation": "Managed Service for Apache Spark (formerly Dataproc) is a fully managed Hadoop and Spark service that creates and manages clusters and job orchestration, avoiding the administration required by a manually deployed Compute Engine Hadoop cluster. Spot VM workers lower compute cost for fault-tolerant batch workloads, making a Managed Service for Apache Spark cluster with Spot VM workers the best fit.",
		"learnMore": [{
			"title": "Managed Service for Apache Spark FAQ",
			"url": "https://docs.cloud.google.com/dataproc/docs/resources/faq"
		}, {
			"title": "Dataproc best practices",
			"url": "https://cloud.google.com/blog/topics/developers-practitioners/dataproc-best-practices-guide"
		}]
	},
	{
		"id": 14,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/14-ensuring-solution-and-operations-excellence",
		"stem": "Mountkirk Games wants to establish a continuous-delivery pipeline. Its architecture contains many small services that it needs to update and roll back quickly. Mountkirk Games has these requirements:\n\nServices are deployed redundantly across multiple regions in the US and Europe.\n\nOnly frontend services are exposed on the public internet.\n\nThey can provide a single frontend IP for their fleet of services.\n\nDeployment artifacts are immutable.\n\nWhich product set should they use?",
		"choices": [
			{
				"key": "A",
				"text": "Google Cloud Storage, Google Cloud Dataflow, Google Compute Engine"
			},
			{
				"key": "B",
				"text": "Google Cloud Storage, Google App Engine, Google Network Load Balancer"
			},
			{
				"key": "C",
				"text": "Google Kubernetes Registry, Google Container Engine, Google HTTP(S) Load Balancer"
			},
			{
				"key": "D",
				"text": "Google Cloud Functions, Google Cloud Pub/Sub, Google Cloud Deployment Manager"
			}
		],
		"correct": "C",
		"explanation": "A container registry provides versioned container deployment artifacts, and Google Kubernetes Engine (formerly Google Container Engine) supports deploying and rolling back independently managed services. A global external HTTP(S) load balancer provides a single public entry point and can route internet traffic to healthy service backends across multiple regions, allowing only frontend services to be publicly exposed. Immutable container image tags or digests ensure a deployed artifact cannot be silently replaced.",
		"learnMore": [{
			"title": "Multi Cluster Ingress",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/multi-cluster-ingress"
		}, {
			"title": "Container concepts in Artifact Registry",
			"url": "https://cloud.google.com/artifact-registry/docs/container-concepts"
		}]
	},
	{
		"id": 15,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/15-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Company Overview —\n\nKnightMotives is a car manufacturer that specializes in autonomous, self-driving vehicles, including Battery Electric Vehicles (BEVs), hybrids, and traditional internal combustion engine (ICE) vehicles. Although KnightMotives has advanced the in-vehicle experience in its BEV fleet, the hybrid and ICE vehicles have not yet adopted these new systems and are regarded poorly by critics and drivers. The absence of modern in-vehicle technology in hybrid and ICE vehicles has led to declining sales and customer satisfaction.\n\nKnightMotives wants to modernize the consumer experience across all vehicles within five years. Artificial Intelligence provides a unique opportunity to transform the in-vehicle experience, as well as the shopping, buying, and service/maintenance experience. Investing in this new technology will require a global shift in financial priorities.\n\nKnightMotives also wants to enhance its unreliable online ordering system. Systems that let customers build their vehicle online for acquisition through a dealer are not providing the data or reliability dealers require, causing a strain in the relationship between KnightMotives and dealers. Service technicians and sales staff require improved tooling to advance dealer success, including for built-to-order vehicles.\n\nSolution Concept —\n\nKnightMotives wants to move from manufacturing cars to creating a complete and compelling “automotive experience.” The strategy emphasizes delivering a consistent experience across all models, developing AI-powered features, producing new revenue through data monetization, adopting a digital focus to distinguish its brand from competitors, and creating better tools for mechanics and salespeople.\n\nExisting Technical Environment —\n\nKnightMotives's IT is primarily on-premises, with some applications on major cloud platforms. Its supply chain operates on an outdated mainframe, and Enterprise Resource Planning (ERP) is also outdated, making new promotions and dealer discounts hard to implement. Dealers have no budget for new equipment. Vehicles are fragmented across multiple code bases, with significant technical debt caused by supporting backward compatibility. Network connectivity to manufacturing plants and vehicle connectivity in rural areas are challenges.\n\nBusiness Requirements —\n\nKey business requirements include cultivating a personalized relationship with the driver and providing a cohesive experience across all models. Establishing a better build-to-order model will reduce time on the lot and offer transparency to both dealers and customers. KnightMotives also seeks to monetize corporate data to fund new technology investments, because its current AI infrastructure is obsolete and corporate data is still siloed. Security is a primary concern because of previous data breaches. Compliance with European Union (EU) data-protection regulations, especially for emerging autonomous platforms, is critical.\n\nKnightMotives plans significant investments in fully autonomous-driving capabilities, with initial implementation aimed at regions with favorable regulatory environments. Employee upskilling, attracting top-tier talent, and improving communication between business and technical teams are also critical goals.\n\nTechnical Requirements —\n\nModernizing the in-vehicle experience includes creating a consistent user experience (UX) that seamlessly integrates AI-powered features across all models, updating in-vehicle hardware and software in legacy models to support new UX features and AI capabilities, and ensuring dependable network connectivity—especially in rural areas—to support real-time AI features and data transmission.\n\nNetwork upgrades are required to support greater data traffic and improve connectivity between plants and headquarters.\n\nIT infrastructure modernization requires adopting a hybrid-cloud strategy to gain the benefits of both on-premises and cloud infrastructure, and progressively modernizing or replacing legacy systems to increase efficiency and agility.\n\nAutonomous-vehicle development and testing requires investing in leading AI and machine-learning technologies, building a robust simulation environment, and ensuring compliance with evolving autonomous-vehicle regulations.\n\nData monetization and insights requires implementing a robust data-management platform, strict data-security and privacy measures, and scalable AI/ML infrastructure.\n\nIncreased emphasis on security and risk management involves implementing a comprehensive security framework to protect against cyber threats and data breaches, developing an incident-response plan, and providing security-awareness training to employees.\n\nDelivering a delightful experience for dealers and customers requires improving the online build-to-order system; developing modern dealer tools to streamline dealer operations, including sales, service, and inventory management; and implementing a comprehensive Customer Relationship Management (CRM) system to track customer interactions, personalize experiences, and improve customer satisfaction.\n\nExecutive Statement —\n\nKnightMotives is committed to improving safety and saving lives by using an extensive body of data—including driving, road conditions, behavioral studies, and crash-safety statistics—to create compelling digital experiences for drivers. Our AI consistently exceeds national safety statistics, ensuring that the distinctive and coveted KnightMotives experience is aligned across all vehicle models.\n\nMichael Knight, KnightMotives CEO\n\nFor this question, use the KnightMotives Automotive case study. You are responsible for designing the network infrastructure architecture for KnightMotives's new Google Cloud environment. You need to design the new VPC topology. You want to provide guaranteed bandwidth and low latency between the plants and Google Cloud resources. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a Standard Tier VPC. and ensure a subnet is available in the region closest to a plant. Establish a Cloud Interconnect between each subnet and the local plant."
			},
			{
				"key": "B",
				"text": "Create a Standard Tier VPC. and ensure a subnet is available in the region closest to a plant Establish Direct Peering between Google's Edge Network and the local plant."
			},
			{
				"key": "C",
				"text": "Create a Premium Ter VPand ensure a subnet is available in the region closest to a plant. Establish a Cloud Interconnect between each subnet and the local plant."
			},
			{
				"key": "D",
				"text": "Create a Premium Ter VPC. and ensure a subnet is available in the region closest to a plant. Establish Direct Peering between Google's Edge Network and the local plant."
			}
		],
		"correct": "C",
		"explanation": "Cloud Interconnect provides dedicated connectivity between on-premises networks and VPC networks, avoiding the public internet and supporting scalable connection capacity, low latency, and high availability. Premium Tier is intended to optimize network performance. Direct Peering is not the appropriate mechanism for private connectivity from plants to VPC resources.",
		"learnMore": [{
			"title": "Cloud Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview"
		}, {
			"title": "Network Service Tiers overview",
			"url": "https://docs.cloud.google.com/network-tiers/docs/overview"
		}]
	},
	{
		"id": 16,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/16-designing-for-security-and-compliance",
		"stem": "You developed an application with Gemini Enterprise Agent Platform that identifies famous paintings from uploaded images. You need to test the application and let specific people upload images during the next 24 hours. Not every user has a Google Account. How should users upload images?",
		"choices": [
			{
				"key": "A",
				"text": "Have users upload the images to Cloud Storage. Protect the bucket with a password that expires after 24 hours."
			},
			{
				"key": "B",
				"text": "Have users upload the images to Cloud Storage using a signed URL that expires after 24 hours."
			},
			{
				"key": "C",
				"text": "Create an App Engine web application where users can upload images. Configure App Engine to disable the application after 24 hours. Authenticate users via Cloud Identity."
			},
			{
				"key": "D",
				"text": "Create an App Engine web application where users can upload images for the next 24 hours. Authenticate users via Cloud Identity."
			}
		],
		"correct": "B",
		"explanation": "A Cloud Storage signed URL can grant time-limited permission to upload a particular object. Anyone who has the signed URL can use it without a Google Account, and its expiration can be set to 24 hours.",
		"learnMore": [{
			"title": "Signed URLs — Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/access-control/signed-urls"
		}]
	},
	{
		"id": 17,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/17-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "The operations team at your company wants to retain Cloud VPN log events for one year. You need to configure the cloud infrastructure to store these logs. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set up a filter in Cloud Logging and a Cloud Storage bucket as an export target for the logs you want to save."
			},
			{
				"key": "B",
				"text": "Enable the Compute Engine API, and then enable logging on the firewall rules that match the traffic you want to save."
			},
			{
				"key": "C",
				"text": "Set up a Cloud Logging Dashboard titled Cloud VPN Logs, and then add a chart that queries for the VPN metrics over a one-year time period."
			},
			{
				"key": "D",
				"text": "Set up a filter in Cloud Logging and a topic in Pub/Sub to publish the logs."
			}
		],
		"correct": "A",
		"explanation": "A Cloud Logging sink can apply an inclusion filter for the required Cloud VPN log entries and route matching entries to a Cloud Storage bucket. Cloud Storage is a supported Cloud Logging sink destination for long-term log storage; configure the bucket so that no lifecycle policy removes the archived objects before one year.",
		"learnMore": [{
			"title": "Route logs to supported destinations",
			"url": "https://docs.cloud.google.com/logging/docs/export/configure_export_v2"
		}, {
			"title": "Route log entries",
			"url": "https://docs.cloud.google.com/logging/docs/routing/overview"
		}]
	},
	{
		"id": 18,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/18-designing-for-security-and-compliance",
		"stem": "For this question, refer to the EHR Healthcare case study. EHR Healthcare recently suffered unauthorized access to its Kubernetes-based applications because credentials were compromised, resulting in a security breach. You must secure access between its on-premises systems and the Google Kubernetes Engine (GKE) environment, while preserving regulatory compliance and integrating with EHR's existing identity provider. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy an OpenID Connect (OIDC) identity provider in GKE, and integrate it with Active Directory for centralized authentication and fine-grained authorization controls."
			},
			{
				"key": "B",
				"text": "Establish a secure VPN tunnel between the on-premises network and the GKE VPC, and implement strict firewall rules to restrict access based on source IP addresses and ports."
			},
			{
				"key": "C",
				"text": "Configure Workload Identity Federation with Active Directory to enable authentication and authorization for applications across both Kubernetes environments."
			},
			{
				"key": "D",
				"text": "Create a service account with minimal permissions for each application running in GKE, and distribute the credentials securely to the on-premises systems."
			}
		],
		"correct": "A",
		"explanation": "An OpenID Connect (OIDC) identity provider integrated with Active Directory centralizes authentication through the existing enterprise identity system and can pass user and group claims for fine-grained Kubernetes RBAC authorization. This reduces reliance on separately distributed long-lived credentials and supports auditable, policy-based access controls required for regulated environments. GKE supports external identity providers that use OIDC, with identity claims mapped to Kubernetes users and groups for authorization.",
		"learnMore": [{
			"title": "Use external identity providers to authenticate to GKE",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/oidc"
		}]
	},
	{
		"id": 19,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/19-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You need to deploy Microsoft SQL Server on GCP. Management requires no downtime if a data center outage occurs in any zone within a GCP region. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure a Cloud SQL instance with high availability enabled."
			},
			{
				"key": "B",
				"text": "Configure a Cloud Spanner instance with a regional instance configuration."
			},
			{
				"key": "C",
				"text": "Set up SQL Server on Compute Engine, using Always On Availability Groups using Windows Failover Clustering. Place nodes in different subnets."
			},
			{
				"key": "D",
				"text": "Set up SQL Server Always On Availability Groups using Windows Failover Clustering. Place nodes in different zones."
			}
		],
		"correct": "D",
		"explanation": "SQL Server Always On Availability Groups use Windows Server Failover Clustering to provide automatic high availability. Placing cluster nodes in different zones within the same region isolates replicas from a zonal data-center outage, allowing a surviving replica to take over. Google Cloud documents a deployment with SQL Server cluster nodes distributed across different zones for this purpose.",
		"learnMore": [{
			"title": "Configure SQL Server Always On availability groups with synchronous commit using an internal load balancer",
			"url": "https://cloud.google.com/compute/docs/instances/sql-server/configure-availability"
		}, {
			"title": "Disaster recovery for Microsoft SQL Server",
			"url": "https://cloud.google.com/compute/docs/instances/sql-server/disaster-recovery-for-microsoft-sql-server"
		}]
	},
	{
		"id": 20,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/20-ensuring-solution-and-operations-excellence",
		"stem": "Your company uses the Firewall Insights feature in Google Network Intelligence Center and has several firewall rules applied to Compute Engine instances.\n\nYou need to assess the efficiency of the applied firewall ruleset. When you open the Firewall Insights page in the Google Cloud Console, you find that no log rows are displayed. What should you do to troubleshoot this issue?",
		"choices": [
			{
				"key": "A",
				"text": "Enable Virtual Private Cloud (VPC) flow logging."
			},
			{
				"key": "B",
				"text": "Enable Firewall Rules Logging for the firewall rules you want to monitor."
			},
			{
				"key": "C",
				"text": "Verify that your user account is assigned the compute.networkAdmin Identity and Access Management (IAM) role."
			},
			{
				"key": "D",
				"text": "Install the Google Cloud SDK, and verify that there are no Firewall logs in the command line output."
			}
		],
		"correct": "B",
		"explanation": "Firewall Insights metrics and log-based usage insights are generated from Firewall Rules Logging and are available only for firewall rules that have Firewall Rules Logging enabled. Enable that logging on the firewall rules being monitored so Firewall Insights can collect and display their usage data.",
		"learnMore": [{
			"title": "Enable APIs and features — Firewall Insights",
			"url": "https://docs.cloud.google.com/network-intelligence-center/docs/firewall-insights/how-to/enable-api-features"
		}, {
			"title": "Troubleshoot Firewall Insights",
			"url": "https://docs.cloud.google.com/network-intelligence-center/docs/firewall-insights/support/troubleshooting"
		}]
	},
	{
		"id": 21,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/21-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "You want to automate creation of a managed instance group. The VMs have many OS package dependencies, and you want to minimize startup time for new VMs in the instance group.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Terraform to create the managed instance group and a startup script to install the OS package dependencies."
			},
			{
				"key": "B",
				"text": "Create a custom VM image with all OS package dependencies. Use Infrastructure Manager to create the managed instance group with the VM image."
			},
			{
				"key": "C",
				"text": "Use Puppet to create the managed instance group and install the OS package dependencies."
			},
			{
				"key": "D",
				"text": "Use Infrastructure Manager to create the managed instance group and Ansible to install the OS package dependencies."
			}
		],
		"correct": "B",
		"explanation": "A custom VM image preinstalls the required OS package dependencies, so each new VM does not need to download and install them during boot. Google Cloud documents that custom images are more deterministic and start more quickly than VMs configured with startup scripts, and that image baking provides a shorter time from boot to application readiness.",
		"learnMore": [{
			"title": "Create instance templates",
			"url": "https://cloud.google.com/compute/docs/instance-templates/create-instance-templates"
		}, {
			"title": "Image management best practices",
			"url": "https://cloud.google.com/compute/docs/images/image-management-best-practices"
		}]
	},
	{
		"id": 22,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/22-designing-and-planning-a-cloud-solution-architecture",
		"stem": "For this question, use the Mountkirk Games case study. You are responsible for the architecture of the new Game Backend Platform. The game communicates with the backend through a REST API.\n\nYou want to follow Google-recommended practices. How should you design the backend?",
		"choices": [
			{
				"key": "A",
				"text": "Create an instance template for the backend. For every region, deploy it on a multi-zone managed instance group. Use an L4 load balancer."
			},
			{
				"key": "B",
				"text": "Create an instance template for the backend. For every region, deploy it on a single-zone managed instance group. Use an L4 load balancer."
			},
			{
				"key": "C",
				"text": "Create an instance template for the backend. For every region, deploy it on a multi-zone managed instance group. Use an L7 load balancer."
			},
			{
				"key": "D",
				"text": "Create an instance template for the backend. For every region, deploy it on a single-zone managed instance group. Use an L7 load balancer."
			}
		],
		"correct": "C",
		"explanation": "Application Load Balancers provide Layer 7 load balancing for HTTP and HTTPS traffic, which is appropriate for a REST API. A regional managed instance group spreads identical VM instances across multiple zones, protecting the backend from a zonal failure and supporting a highly available serving workload.",
		"learnMore": [{
			"title": "Application Load Balancer overview",
			"url": "https://cloud.google.com/load-balancing/docs/application-load-balancer"
		}, {
			"title": "About regional managed instance groups",
			"url": "https://cloud.google.com/compute/docs/instance-groups/regional-migs"
		}]
	},
	{
		"id": 23,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/23-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "The database administration team has asked for your help improving the performance of its new database server running on Google Compute Engine. The database imports and normalizes its performance statistics and is built with MySQL running on Debian Linux. They have an n1-standard-8 virtual machine with 80 GB of SSD persistent disk.\n\nWhat should they change to obtain better performance from this system?",
		"choices": [
			{
				"key": "A",
				"text": "Increase the virtual machine's memory to 64 GB"
			},
			{
				"key": "B",
				"text": "Create a new virtual machine running PostgreSQL"
			},
			{
				"key": "C",
				"text": "Dynamically resize the SSD persistent disk to 500 GB"
			},
			{
				"key": "D",
				"text": "Migrate their performance metrics warehouse to BigQuery"
			},
			{
				"key": "E",
				"text": "Modify all of their batch jobs to use bulk inserts into the database"
			}
		],
		"correct": "C",
		"explanation": "SSD Persistent Disk performance scales with disk size, up to the performance limits of the attached VM. Resizing the 80 GB SSD Persistent Disk to 500 GB increases the disk’s available IOPS and throughput, improving the database’s storage-intensive import and normalization operations.",
		"learnMore": [{
			"title": "Persistent Disk performance overview",
			"url": "https://cloud.google.com/compute/docs/disks/performance"
		}]
	},
	{
		"id": 24,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/24-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "The marketing department plans to send a promotional email campaign. The development team wants to minimize direct operations management. They anticipate customer response ranging from 100 to 500,000 click-throughs per day. The link directs users to a simple website that explains the promotion and gathers user information and preferences.\n\nWhich infrastructure should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": "Use Google App Engine to serve the website and Firestore in Datastore mode to store user data."
			},
			{
				"key": "B",
				"text": "Use a Google Kubernetes Engine (GKE) cluster to serve the website and store data to persistent disk."
			},
			{
				"key": "C",
				"text": "Use a managed instance group to serve the website and Google Cloud Bigtable to store user data."
			},
			{
				"key": "D",
				"text": "Use a single Compute Engine virtual machine (VM) to host a web server, backend by Google Cloud SQL."
			}
		],
		"correct": "A",
		"explanation": "Google App Engine is a managed application platform that automatically scales application instances in response to traffic volume. Firestore in Datastore mode is a fully managed, automatically scalable NoSQL database suited to storing user-submitted information and preferences. Together, they accommodate highly variable demand with minimal operational management.",
		"learnMore": [{
			"title": "How instances are managed — App Engine standard environment",
			"url": "https://cloud.google.com/appengine/docs/standard/how-instances-are-managed"
		}, {
			"title": "Datastore",
			"url": "https://cloud.google.com/products/datastore"
		}]
	},
	{
		"id": 25,
		"status": "Retired",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/25-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "Dress4Win has asked you to recommend the machine types on which they should deploy their application servers.\n\nHow should you proceed?",
		"choices": [
			{
				"key": "A",
				"text": "Perform a mapping of the on-premises physical hardware cores and RAM to the nearest machine types in the cloud."
			},
			{
				"key": "B",
				"text": "Recommend that Dress4Win deploy application servers to machine types that offer the highest RAM to CPU ratio available."
			},
			{
				"key": "C",
				"text": "Recommend that Dress4Win deploy into production with the smallest instances available, monitor them over time, and scale the machine type up until the desired performance is reached."
			},
			{
				"key": "D",
				"text": "Identify the number of virtual cores and RAM associated with the application server virtual machines align them to a custom machine type in the cloud, monitor performance, and scale the machine types up until the desired performance is reached."
			}
		],
		"correct": "D",
		"explanation": "Virtual CPU and memory allocations from the existing application-server VMs provide a practical baseline for an initial cloud configuration. Compute Engine custom machine types allow CPU and memory to be specified independently within the selected machine family’s limits, and observed workload performance should drive subsequent resizing.",
		"learnMore": [{
			"title": "Create a VM with a custom machine type",
			"url": "https://docs.cloud.google.com/compute/docs/instances/creating-instance-with-custom-machine-type"
		}, {
			"title": "General-purpose machine family for Compute Engine",
			"url": "https://docs.cloud.google.com/compute/docs/general-purpose-machines"
		}]
	},
	{
		"id": 26,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/26-designing-for-security-and-compliance",
		"stem": "The company wants to experiment with the cloud while keeping risk low. It wants to archive approximately 100 TB of log data in the cloud, test the analytics capabilities available there, and retain the data as a long-term disaster-recovery backup.\n\nWhich two actions should you take?",
		"choices": [
			{
				"key": "A",
				"text": "Load logs into Google BigQuery"
			},
			{
				"key": "B",
				"text": "Load logs into Google Cloud SQL"
			},
			{
				"key": "C",
				"text": "Import logs into Google Cloud Observability"
			},
			{
				"key": "D",
				"text": "Insert logs into Google Cloud Bigtable"
			},
			{
				"key": "E",
				"text": "Upload log files into Google Cloud Storage"
			}
		],
		"correct": "AE",
		"explanation": "BigQuery supports loading and querying large-scale data for analytics. Cloud Storage provides highly durable storage and its Archive class is designed for long-term archiving, online backup, and disaster recovery, so keeping the log files there preserves a durable backup while BigQuery enables analysis.",
		"learnMore": [{
			"title": "Introduction to loading data | BigQuery",
			"url": "https://cloud.google.com/bigquery/docs/loading-data"
		}, {
			"title": "Storage classes | Cloud Storage",
			"url": "https://cloud.google.com/storage/docs/storage-classes"
		}]
	},
	{
		"id": 27,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/27-ensuring-solution-and-operations-excellence",
		"stem": "An application sends HTTP requests to Cloud Storage. From time to time, those requests fail with 5xx and 429 HTTP status codes.\n\nHow should these error types be handled?",
		"choices": [
			{
				"key": "A",
				"text": "Use gRPC instead of HTTP for better performance."
			},
			{
				"key": "B",
				"text": "Implement retry logic using a truncated exponential backoff strategy."
			},
			{
				"key": "C",
				"text": "Make sure the Cloud Storage bucket is multi-regional for geo-redundancy."
			},
			{
				"key": "D",
				"text": "Monitor https://status.cloud.google.com/feed.atom and only make requests if Cloud Storage is not reporting an incident."
			}
		],
		"correct": "B",
		"explanation": "Cloud Storage treats HTTP 429 and 5xx responses as transient errors that can be retried. A truncated exponential backoff strategy increases the delay between attempts up to a limit, reducing repeated load during rate limiting or temporary service failures. Retries should be limited and applied only to operations that are safe to retry.",
		"learnMore": [{
			"title": "Cloud Storage retry strategy",
			"url": "https://cloud.google.com/storage/docs/retry-strategy"
		}, {
			"title": "Cloud Storage JSON API HTTP status and error codes",
			"url": "https://cloud.google.com/storage/docs/json_api/v1/status-codes"
		}]
	},
	{
		"id": 28,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/28-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company is designing its application landscape on Compute Engine. When a zonal outage occurs, the application must be restored in another zone as quickly as possible with the most recent application data. You need to design a solution that meets this requirement. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a snapshot schedule for the disk containing the application data. Whenever a zonal outage occurs, use the latest snapshot to restore the disk in the same zone."
			},
			{
				"key": "B",
				"text": "Configure the Compute Engine instances with an instance template for the application, and use a regional persistent disk for the application data. Whenever a zonal outage occurs, use the instance template to spin up the application in another zone in the same region. Use the regional persistent disk for the application data."
			},
			{
				"key": "C",
				"text": "Create a snapshot schedule for the disk containing the application data. Whenever a zonal outage occurs, use the latest snapshot to restore the disk in another zone within the same region."
			},
			{
				"key": "D",
				"text": "Configure the Compute Engine instances with an instance template for the application, and use a regional persistent disk for the application data. Whenever a zonal outage occurs, use the instance template to spin up the application in another region. Use the regional persistent disk for the application data."
			}
		],
		"correct": "B",
		"explanation": "Regional Persistent Disk synchronously replicates disk data between two zones in the same region, providing the current data and enabling failover after a zonal outage. An instance template supports quickly creating the replacement Compute Engine instance in the healthy zone. Snapshot-based recovery can lose changes made after the last snapshot and adds restoration time; regional disks are not a cross-region failover mechanism.",
		"learnMore": [{
			"title": "About synchronous disk replication",
			"url": "https://cloud.google.com/compute/docs/disks/about-regional-persistent-disk"
		}, {
			"title": "Manage failures for regional disks",
			"url": "https://cloud.google.com/compute/docs/disks/repd-failover"
		}]
	},
	{
		"id": 29,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/29-designing-and-planning-a-cloud-solution-architecture",
		"stem": "JencoMart wants to migrate its User Profiles database to Google Cloud Platform.\n\nWhich Google Database should it use?",
		"choices": [
			{
				"key": "A",
				"text": "Cloud Spanner"
			},
			{
				"key": "B",
				"text": "Google BigQuery"
			},
			{
				"key": "C",
				"text": "Google Cloud SQL"
			},
			{
				"key": "D",
				"text": "Google Cloud Datastore"
			}
		],
		"correct": "D",
		"explanation": "Cloud Datastore is a fully managed, scalable NoSQL document database for application data. Google Cloud documentation specifically identifies user profiles that provide customized experiences based on past activities and preferences as a suitable Datastore use case.",
		"learnMore": [{
			"title": "Datastore Overview",
			"url": "https://docs.cloud.google.com/datastore/docs/concepts/overview?hl=en"
		}]
	},
	{
		"id": 30,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/30-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company needs to track whether a person is present in a meeting room reserved for a scheduled meeting. There are 1,000 meeting rooms across 5 offices on 3 continents. Each room has a motion sensor that reports its status every second. Motion-detector data contains only a sensor ID and several different discrete pieces of information. Analysts will use this data along with information about account owners and office locations.\n\nWhich database type should you use?",
		"choices": [
			{
				"key": "A",
				"text": "Flat file"
			},
			{
				"key": "B",
				"text": "NoSQL"
			},
			{
				"key": "C",
				"text": "Relational"
			},
			{
				"key": "D",
				"text": "Blobstore"
			}
		],
		"correct": "B",
		"explanation": "High-volume sensor telemetry with 1,000 devices reporting every second requires horizontal scalability and flexible schema. NoSQL databases excel at this workload, efficiently storing keyed records with discrete status attributes while supporting ad-hoc queries against reference data (account owners, locations). Relational databases impose overhead on high-velocity writes; flat files and blobstores are not queryable.",
		"learnMore": []
	},
	{
		"id": 31,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/31-designing-for-security-and-compliance",
		"stem": "Mountkirk Games needs to secure connectivity from its new gaming application platform to Google Cloud. You want to simplify the process while following Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure Workload Identity and service accounts to be used by the application platform."
			},
			{
				"key": "B",
				"text": "Use Kubernetes Secrets, which are obfuscated by default. Configure these Secrets to be used by the application platform."
			},
			{
				"key": "C",
				"text": "Configure Kubernetes Secrets to store the secret, enable Application-Layer Secrets Encryption, and use Cloud Key Management Service (Cloud KMS) to manage the encryption keys. Configure these Secrets to be used by the application platform."
			},
			{
				"key": "D",
				"text": "Configure HashiCorp Vault on Compute Engine, and use customer managed encryption keys and Cloud Key Management Service (Cloud KMS) to manage the encryption keys. Configure these Secrets to be used by the application platform."
			}
		],
		"correct": "A",
		"explanation": "Workload Identity Federation for GKE lets Kubernetes workloads authenticate to Google Cloud through Kubernetes and IAM service accounts, using short-lived credentials and fine-grained IAM permissions. It avoids storing and managing service-account keys in Kubernetes Secrets, making it the recommended, streamlined authentication method for GKE workloads accessing Google Cloud services.",
		"learnMore": [{
			"title": "Authenticate to Google Cloud APIs from GKE workloads",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/workload-identity"
		}, {
			"title": "Authentication for Google Cloud APIs and services",
			"url": "https://docs.cloud.google.com/docs/authentication"
		}]
	},
	{
		"id": 32,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/32-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "A customer operates a web service that e-commerce sites use to provide product recommendations to users. The company has started experimenting with a machine learning model on Google Cloud Platform to improve result quality.\n\nWhat should the customer do to improve the model’s results over time?",
		"choices": [
			{
				"key": "A",
				"text": "Export Agent Platform performance metrics from Cloud Monitoring to BigQuery, to be used to analyze the efficiency of the model."
			},
			{
				"key": "B",
				"text": "Build a roadmap to move the machine learning model training from Cloud GPUs to Cloud TPUs, which offer better results."
			},
			{
				"key": "C",
				"text": "Monitor Compute Engine announcements for availability of newer CPU architectures, and deploy the model to them as soon as they are available for additional performance."
			},
			{
				"key": "D",
				"text": "Save a history of recommendations and results of the recommendations in BigQuery, to be used as training data."
			}
		],
		"correct": "D",
		"explanation": "A recommendation model improves when it is retrained with historical recommendations and their observed outcomes, such as clicks, purchases, or other feedback. BigQuery can retain this growing interaction dataset for analysis and model training, enabling the model to learn which recommendations were effective.",
		"learnMore": [{
			"title": "Recommendation overview | BigQuery | Google Cloud Documentation",
			"url": "https://cloud.google.com/bigquery/docs/recommendation-overview"
		}]
	},
	{
		"id": 33,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/33-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "A company is developing a new application that will let globally distributed users upload pictures and share them with selected users. The application must support millions of concurrent users. The company wants developers to focus only on writing code, without creating or maintaining the underlying infrastructure. Which service should be used to deploy the application?",
		"choices": [
			{
				"key": "A",
				"text": "App Engine"
			},
			{
				"key": "B",
				"text": "Cloud Endpoints"
			},
			{
				"key": "C",
				"text": "Compute Engine"
			},
			{
				"key": "D",
				"text": "Google Kubernetes Engine"
			}
		],
		"correct": "A",
		"explanation": "App Engine is a fully managed, serverless platform for hosting web applications at scale. It provisions servers and automatically scales application instances as demand changes, allowing developers to concentrate on application code rather than infrastructure management.",
		"learnMore": [{
			"title": "App Engine documentation",
			"url": "https://docs.cloud.google.com/appengine/docs"
		}]
	},
	{
		"id": 34,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/34-ensuring-solution-and-operations-excellence",
		"stem": "Your team is building a web application that will be deployed on Google Kubernetes Engine (GKE). Your CTO expects a successful launch, and you must ensure that the application can support the anticipated load of tens of thousands of users. You want to test the current deployment to confirm that application latency remains below a specified threshold. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use a load testing tool to simulate the expected number of concurrent users and total requests to your application, and inspect the results."
			},
			{
				"key": "B",
				"text": "Enable autoscaling on the GKE cluster and enable horizontal pod autoscaling on your application deployments. Send curl requests to your application, and validate if the auto scaling works."
			},
			{
				"key": "C",
				"text": "Replicate the application over multiple GKE clusters in every Google Cloud region. Configure a global external Application Load Balancer to expose the different clusters over a single global IP address."
			},
			{
				"key": "D",
				"text": "Use Cloud Debugger in the development environment to understand the latency between the different microservices."
			}
		],
		"correct": "A",
		"explanation": "Load testing simulates the expected number of concurrent users and request volume, allowing latency and other performance results to be measured against the required threshold. Google Cloud guidance states that controlled load testing helps assess capacity-planning trade-offs such as throughput and latency.",
		"learnMore": [{
			"title": "Guidelines for load testing backend services with Application Load Balancers",
			"url": "https://cloud.google.com/load-balancing/docs/backend-service-load-testing"
		}, {
			"title": "Run full-stack workloads at scale on GKE",
			"url": "https://cloud.google.com/kubernetes-engine/docs/tutorials/full-stack-scale"
		}]
	},
	{
		"id": 35,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/35-designing-for-security-and-compliance",
		"stem": "Your development team has built a structured API for retrieving vehicle data. They want third parties to develop dealership tools that use this vehicle event data. You want to enable delegated authorization for this data.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Build or leverage an OAuth-compatible access control system"
			},
			{
				"key": "B",
				"text": "Build SAML 2.0 SSO compatibility into your authentication system"
			},
			{
				"key": "C",
				"text": "Restrict data access based on the source IP address of the partner systems"
			},
			{
				"key": "D",
				"text": "Create secondary credentials for each dealer that can be given to the trusted third party"
			}
		],
		"correct": "A",
		"explanation": "OAuth-compatible access control supports delegated authorization: a resource owner can authorize a third-party client to access protected API resources through scoped, time-limited, and revocable access tokens without disclosing the resource owner’s credentials.",
		"learnMore": [{
			"title": "RFC 6749: The OAuth 2.0 Authorization Framework",
			"url": "https://datatracker.ietf.org/doc/html/rfc6749.html"
		}]
	},
	{
		"id": 36,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/36-managing-implementation",
		"stem": "You have an application running on Google Kubernetes Engine in a Deployment named echo-deployment. The Deployment is exposed through a Service named echo-service. You need to update the application while minimizing application downtime. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use kubectl set image deployment/echo-deployment <new-image>"
			},
			{
				"key": "B",
				"text": "Use the rolling update functionality of the Instance Group behind the Kubernetes cluster"
			},
			{
				"key": "C",
				"text": "Update the deployment yaml file with the new container image. Use kubectl delete deployment/echo-deployment and kubectl create ג€\"f <yaml-file>"
			},
			{
				"key": "D",
				"text": "Update the service yaml file which the new container image. Use kubectl delete service/echo-service and kubectl create ג€\"f <yaml-file>"
			}
		],
		"correct": "A",
		"explanation": "Changing the container image of an existing Kubernetes Deployment initiates a Deployment rollout. The rolling-update mechanism replaces Pods progressively while retaining available Pods to serve traffic through the Service, minimizing application downtime.",
		"learnMore": [{
			"title": "Deploying a stateless Linux application | Google Kubernetes Engine",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/stateless-apps"
		}]
	},
	{
		"id": 37,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/37-designing-for-security-and-compliance",
		"stem": "You are designing a new insurance claims-processing application that will be deployed on Google Kubernetes Engine (GKE). Your company’s compliance team requires a complete, non-repudiable audit trail for every administrative action from day one. The application must record:\n\nWho deploys a new container image\n\nWho changes the GKE cluster’s configuration\n\nWho uses kubectl to interact with running pods or Kubernetes secrets\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Enable Binary Authorization on the GKE cluster, and create a policy that requires all deployed container images to be signed by a trusted attestor."
			},
			{
				"key": "B",
				"text": "Deploy a DaemonSet to every node in the GKE cluster that runs a logging agent to collect and forward all container logs to Cloud Logging."
			},
			{
				"key": "C",
				"text": "Enable GKE Audit Logging to send Kubernetes API server logs to Cloud Logging, and ensure Cloud Audit Logs are enabled for the project."
			},
			{
				"key": "D",
				"text": "Activate the Security Command Center Premium tier to analyze GKE logs and detect threats, vulnerabilities, and misconfigurations in real time."
			}
		],
		"correct": "C",
		"explanation": "GKE audit logs are generated by the Kubernetes API server and record Kubernetes API actions, including changes made with kubectl to resources such as Pods, Deployments, and Secrets. Cloud Audit Logs records administrative and access activity for Google Cloud resources, including GKE cluster operations. Admin Activity logs capture configuration writes, while Data Access logs must be explicitly enabled when needed for read/write access coverage. Sending these audit records to Cloud Logging provides the centralized record of caller, action, target resource, and time needed for the audit trail.",
		"learnMore": [{
			"title": "GKE audit logging information",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/audit-logging"
		}, {
			"title": "Cloud Audit Logs overview",
			"url": "https://cloud.google.com/logging/docs/audit"
		}]
	},
	{
		"id": 38,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/38-designing-for-security-and-compliance",
		"stem": "A customer support application stores every email and chat conversation in Cloud Bigtable for retention and analysis. What is the recommended way to sanitize personally identifiable information or payment card information in this data before its initial storage?",
		"choices": [
			{
				"key": "A",
				"text": "Hash all data using SHA256"
			},
			{
				"key": "B",
				"text": "Encrypt all data using elliptic curve cryptography"
			},
			{
				"key": "C",
				"text": "De-identify the data with Sensitive Data Protection"
			},
			{
				"key": "D",
				"text": "Use regular expressions to find and redact phone numbers, email addresses, and credit card numbers"
			}
		],
		"correct": "C",
		"explanation": "Google Cloud Sensitive Data Protection can inspect text for sensitive data, including personally identifiable information and payment-card data, and de-identify detected values through transformations such as masking, removal, tokenization, or encryption. This provides purpose-built detection and sanitization before persistent storage, unlike broad hashing/encryption or limited regular-expression matching.",
		"learnMore": [{
			"title": "De-identifying sensitive data | Sensitive Data Protection",
			"url": "https://docs.cloud.google.com/sensitive-data-protection/docs/deidentify-sensitive-data"
		}, {
			"title": "Recommended strategies for mitigating data risk | Sensitive Data Protection",
			"url": "https://docs.cloud.google.com/sensitive-data-protection/docs/best-practices-for-mitigating-data-risk"
		}]
	},
	{
		"id": 39,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/39-ensuring-solution-and-operations-excellence",
		"stem": "For this question, refer to the KnightMotives Automotive case study. KnightMotives has built and deployed a Gemini Enterprise Agent Platform model that provides personalized recommendations in the new car-configuration application. Customers receive optional-equipment recommendations best suited to their persona. The model-training features were derived from previous usage data from the car-configuration application.\n\nFrom prior experience, you know that customer behavior can change over time. For example, during periods of economic certainty and rising stock markets, customers tend to buy more expensive options. You want to detect when customer behavior changes gradually over time so that you can adjust the model. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure Model Monitoring, and select training-serving skew detection."
			},
			{
				"key": "B",
				"text": "Configure Model Monitoring, and select prediction drift detection."
			},
			{
				"key": "C",
				"text": "Configure Knowledge Catalog auto data quality on the prediction request data features using row-level rules."
			},
			{
				"key": "D",
				"text": "Configure Knowledge Catalog auto data quality on the prediction request data features using aggregate rules."
			}
		],
		"correct": "B",
		"explanation": "Prediction drift detection in Model Monitoring on Agent Platform identifies significant changes over time in production prediction data, allowing changes in customer behavior and recommendation patterns to be detected so the model can be adjusted. Training-serving skew detection compares production data with the training-data baseline rather than specifically monitoring temporal drift.",
		"learnMore": [{
			"title": "Monitor feature skew and drift",
			"url": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/model-monitoring/using-model-monitoring"
		}, {
			"title": "AI and ML perspective: Reliability",
			"url": "https://docs.cloud.google.com/architecture/framework/perspectives/ai-ml/reliability"
		}]
	},
	{
		"id": 40,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/40-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "You need to deploy an application on Google Cloud that must run in a Debian Linux environment. The application needs extensive configuration to function correctly. You want to ensure that Debian distribution updates can be installed with minimal manual intervention as they become available. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a Compute Engine instance template using the most recent Debian image. Create an instance from this template, and install and configure the application as part of the startup script. Repeat this process whenever a new Google-managed Debian image becomes available."
			},
			{
				"key": "B",
				"text": "Create a Debian-based Compute Engine instance, install and configure the application, and use OS patch management to install available updates."
			},
			{
				"key": "C",
				"text": "Create an instance with the latest available Debian image. Connect to the instance via SSH, and install and configure the application on the instance. Repeat this process whenever a new Google-managed Debian image becomes available."
			},
			{
				"key": "D",
				"text": "Create a Docker container with Debian as the base image. Install and configure the application as part of the Docker image creation process. Host the container on Google Kubernetes Engine and restart the container whenever a new update is available."
			}
		],
		"correct": "B",
		"explanation": "Google Cloud VM Manager Patch automates operating-system and software patch updates for Compute Engine VMs through scheduled patch deployments. For Debian systems, it supports distribution updates, so an already configured Debian VM can remain in place while available updates are applied with minimal manual effort.",
		"learnMore": [{
			"title": "About Patch — VM Manager",
			"url": "https://docs.cloud.google.com/compute/vm-manager/docs/patch"
		}]
	},
	{
		"id": 41,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/41-designing-for-security-and-compliance",
		"stem": "An organization uses Google Kubernetes Engine (GKE) and Amazon Elastic Kubernetes Service (EKS) to manage a complex Kubernetes environment across multiple cloud providers. You need to deploy a solution that streamlines configuration management, enforces security policies, and ensures consistent application deployment throughout all environments. You want to follow Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Leverage Argo CD for GitOps-based continuous delivery and Open Policy Agent (OPA) for policy enforcement, and develop a controller for multi-cluster configuration management."
			},
			{
				"key": "B",
				"text": "Deploy Crossplane for managing cloud resources as Kubernetes objects, FluxCD for GitOps-based configuration synchronization, and Kyverno for policy enforcement."
			},
			{
				"key": "C",
				"text": "Deploy Kustomize for configuration customization, Config Sync with multiple Git repositories, and a script to enforce security policies."
			},
			{
				"key": "D",
				"text": "Utilize Config Sync as part of GKE to synchronize configurations from a centralized repository, and utilize Policy Controller to enforce policies using OPA Gatekeeper."
			}
		],
		"correct": "D",
		"explanation": "Config Sync synchronizes Kubernetes configurations from a centralized source of truth across a fleet of clusters, helping prevent configuration drift and consistently deploy configurations, policies, and workloads. Policy Controller is Google’s integrated policy engine, based on OPA Gatekeeper, for enforcing programmable security, compliance, and best-practice guardrails across clusters. Google documents this combination for enforcing common configuration across infrastructure, including GKE on AWS.",
		"learnMore": [{
			"title": "Config Sync overview",
			"url": "https://cloud.google.com/kubernetes-engine/config-sync/docs/overview"
		}, {
			"title": "Policy Controller overview",
			"url": "https://cloud.google.com/kubernetes-engine/policy-controller/docs/overview"
		}]
	},
	{
		"id": 42,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/42-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Operational settings, such as oil pressure, can be adjusted on each of TerramEarth's vehicles to improve efficiency according to environmental conditions. Your primary objective is to improve the operating efficiency of all 20 million cellular and unconnected vehicles in the field.\n\nHow can you achieve this objective?",
		"choices": [
			{
				"key": "A",
				"text": "Have you engineers inspect the data for patterns, and then create an algorithm with rules that make operational adjustments automatically"
			},
			{
				"key": "B",
				"text": "Capture all operating data, train machine learning models that identify ideal operations, and run locally to make operational adjustments automatically"
			},
			{
				"key": "C",
				"text": "Implement a Google Cloud Dataflow streaming job with a sliding window, and use Google Cloud Messaging (GCM) to make operational adjustments automatically"
			},
			{
				"key": "D",
				"text": "Capture all operating data, train machine learning models that identify ideal operations, and host in Google Cloud Machine Learning (ML) Platform to make operational adjustments automatically"
			}
		],
		"correct": "B",
		"explanation": "Models trained on operating data can learn the relationship between environmental conditions and efficient vehicle settings. Running inference locally enables automatic adjustments with low latency and continues to function when a vehicle has no network connection; cloud-hosted inference or cloud messaging cannot reliably serve unconnected vehicles.",
		"learnMore": [{
			"title": "What is AI inference? How it works and examples",
			"url": "https://cloud.google.com/discover/what-is-ai-inference"
		}]
	},
	{
		"id": 43,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/43-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are deploying an application to Google Cloud. The application is part of a system. The application in Google Cloud must communicate over a private network with applications in a non-Google Cloud environment. The anticipated average throughput is 200 kbps. The business requires:\n\navailability of the system as close to 100% as possible\n\ncost optimization\n\nYou need to design connectivity between the locations that meets the business requirements. What should you provision?",
		"choices": [
			{
				"key": "A",
				"text": "An HA Cloud VPN gateway connected with two tunnels to an on-premises VPN gateway"
			},
			{
				"key": "B",
				"text": "Two Classic Cloud VPN gateways connected to two on-premises VPN gateways Configure each Classic Cloud VPN gateway to have two tunnels, each connected to different on-premises VPN gateways"
			},
			{
				"key": "C",
				"text": "Two HA Cloud VPN gateways connected to two on-premises VPN gateways Configure each HA Cloud VPN gateway to have two tunnels, each connected to different on-premises VPN gateways"
			},
			{
				"key": "D",
				"text": "A single Cloud VPN gateway connected to an on-premises VPN gateway"
			}
		],
		"correct": "A",
		"explanation": "An HA Cloud VPN gateway configured with two tunnels—one to each of two separate on-premises VPN gateways—provides the 99.99% HA VPN availability SLA. It uses the minimum redundant HA VPN topology needed for the low-throughput connection; additional HA gateways and tunnels increase cost without being required for this topology. Classic VPN offers a lower availability SLA.",
		"learnMore": [{
			"title": "HA VPN topologies",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies"
		}, {
			"title": "Cloud VPN overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
		}]
	},
	{
		"id": 44,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/44-ensuring-solution-and-operations-excellence",
		"stem": "During a high-traffic period of the day, one of your relational databases crashes, but its replica is never promoted to primary. You want to prevent this from happening again.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use a different database"
			},
			{
				"key": "B",
				"text": "Choose larger instances for your database"
			},
			{
				"key": "C",
				"text": "Create snapshots of your database more regularly"
			},
			{
				"key": "D",
				"text": "Implement routinely scheduled failovers of your databases"
			}
		],
		"correct": "D",
		"explanation": "Regularly scheduled failovers test whether the standby can be promoted and whether clients reconnect correctly during a failure. Cloud SQL recommends testing failover to observe an application’s response to automatic failover; backups and larger instances do not validate the promotion path.",
		"learnMore": [{
			"title": "Enable and disable high availability — Cloud SQL for MySQL",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/configure-ha?hl=en"
		}, {
			"title": "About high availability — Cloud SQL for MySQL",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/high-availability?hl=en"
		}]
	},
	{
		"id": 45,
		"status": "Retired",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/45-managing-implementation",
		"stem": "You need to implement network ingress for a new game that satisfies the established business and technical requirements. Mountkirk Games wants every regional game instance to be deployed in multiple Google Cloud regions. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure a global load balancer connected to a managed instance group running Compute Engine instances."
			},
			{
				"key": "B",
				"text": "Configure kubemci with a global load balancer and Google Kubernetes Engine."
			},
			{
				"key": "C",
				"text": "Configure a global load balancer with Google Kubernetes Engine."
			},
			{
				"key": "D",
				"text": "Configure Ingress for Anthos with a global load balancer and Google Kubernetes Engine."
			}
		],
		"correct": "D",
		"explanation": "kubemci is deprecated and its repository archived. The supported way to expose workloads running in GKE clusters across multiple regions behind a single global external load balancer is Multi Cluster Ingress (formerly Ingress for Anthos), which provisions one anycast VIP and routes users to the closest healthy cluster.",
		"learnMore": [{
			"title": "kubemci (deprecated) repository",
			"url": "https://github.com/GoogleCloudPlatform/k8s-multicluster-ingress"
		}, {
			"title": "Multi Cluster Ingress",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/multi-cluster-ingress"
		}]
	},
	{
		"id": 46,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/46-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "A developer on your team deployed an application to Google Kubernetes Engine (GKE) using the Dockerfile below. They report that application deployments take too long.\n\nYou need to optimize this Dockerfile for faster deployment times without adversely affecting the application's functionality. Which two actions should you take?",
		"choices": [
			{
				"key": "A",
				"text": "Remove Python after running pip"
			},
			{
				"key": "B",
				"text": "Remove dependencies from requirements.txt"
			},
			{
				"key": "C",
				"text": "Use a slimmed-down base image like Alpine Linux"
			},
			{
				"key": "D",
				"text": "Use larger machine types for your Google Kubernetes Engine (GKE) node pools"
			},
			{
				"key": "E",
				"text": "Copy the source after he package dependencies (Python and pip) are installed"
			}
		],
		"correct": "CE",
		"explanation": "Using a slim, compatible base image such as Alpine Linux can substantially reduce container image size and therefore reduce image-pull and deployment time. Installing the runtime packages before copying application source lets Docker cache those layers, so ordinary source-code changes do not require reinstalling Python and pip.",
		"learnMore": []
	},
	{
		"id": 47,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/47-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "Your organization is cloud-native and makes extensive use of Google Kubernetes Engine (GKE) to run containerized workloads. You want to adopt infrastructure as code (IaC) principles to simplify and automate the provisioning, configuration, and management of Google Cloud resources while minimizing operational cost. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Install Config Sync, and use YAML manifests in your GitHub repository to automate the provisioning and management of Google Cloud resources."
			},
			{
				"key": "B",
				"text": "Install Config Connector, and use Python to define the desired state of your Google Cloud resources. Apply the Python scripts to provision and manage the resources."
			},
			{
				"key": "C",
				"text": "Set up Config Controller, and use YAML manifests to define the desired state of your Google Cloud resources. Apply these YAML configurations to provision and manage the resources."
			},
			{
				"key": "D",
				"text": "Develop a custom Kubernetes operator within your GKE cluster to automate the execution of your IaC scripts for provisioning and managing Google Cloud resources."
			}
		],
		"correct": "C",
		"explanation": "Config Controller provides a managed environment for using YAML manifests to declare the desired state of Google Cloud resources. It uses Config Connector, whose Kubernetes custom resources and controllers create, manage, and reconcile Google Cloud resources to that desired state, avoiding the operational burden of building and maintaining a custom solution. Config Connector overview",
		"learnMore": [{
			"title": "Config Connector overview",
			"url": "https://cloud.google.com/config-connector/docs/overview"
		}]
	},
	{
		"id": 48,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/48-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Refer to the Mountkirk Games case study for this question. Mountkirk Games wants to future-proof its solution so it can benefit from cloud and technology improvements as they become available. Which two actions should it take?",
		"choices": [
			{
				"key": "A",
				"text": "Store as much analytics and game activity data as financially feasible today so it can be used to train machine learning models to predict user behavior in the future."
			},
			{
				"key": "B",
				"text": "Begin packaging their game backend artifacts in container images and running them on Google Kubernetes Engine to improve the ability to scale up or down based on game activity."
			},
			{
				"key": "C",
				"text": "Set up a CI/CD pipeline using Jenkins and Spinnaker to automate canary deployments and improve development velocity."
			},
			{
				"key": "D",
				"text": "Adopt a schema versioning tool to reduce downtime when adding new game features that require storing additional player data in the database."
			},
			{
				"key": "E",
				"text": "Implement a weekly rolling maintenance process for the Linux virtual machines so they can apply critical kernel patches and package updates and reduce the risk of 0-day vulnerabilities."
			}
		],
		"correct": "AB",
		"explanation": "Future-proofing means positioning to exploit future cloud and technology improvements. Storing as much analytics and game-activity data as is financially feasible now (A) preserves raw signal that can later train machine-learning models to predict user behavior once those capabilities are adopted. Packaging the game backend as container images on Google Kubernetes Engine (B) gives portable, elastically scalable workloads that readily absorb new platform features and scale with game activity. C (a fixed Jenkins/Spinnaker toolchain) and E (weekly manual VM patching) are point implementation choices that lock in specific tooling and legacy VM operations rather than future-proofing, and D (schema versioning) addresses deployment downtime, not benefiting from future cloud improvements.",
		"learnMore": [{
			"title": "Mountkirk Games case study (Google)",
			"url": "https://services.google.com/fh/files/blogs/master_case_study_mountkirk_games.pdf"
		}, {
			"title": "Google Kubernetes Engine overview",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview"
		}]
	},
	{
		"id": 49,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/49-ensuring-solution-and-operations-excellence",
		"stem": "You manage several Google Cloud projects and must interact daily with BigQuery, Bigtable, and Kubernetes Engine by using the gcloud CLI tool. You travel frequently and use different workstations during the week. You want to avoid managing the gcloud CLI manually. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Google Cloud Shell in the Google Cloud Console to interact with Google Cloud."
			},
			{
				"key": "B",
				"text": "Create a Compute Engine instance and install gcloud on the instance. Connect to this instance via SSH to always use the same gcloud installation when interacting with Google Cloud."
			},
			{
				"key": "C",
				"text": "Install gcloud on all of your workstations. Run the command gcloud components auto-update on each workstation"
			},
			{
				"key": "D",
				"text": "Use a package manager to install gcloud on your workstations instead of installing it manually."
			}
		],
		"correct": "A",
		"explanation": "Google Cloud Shell provides browser-based command-line access with the Google Cloud CLI preinstalled, authenticated with the user’s Google credentials, and kept up to date. It can be used from different workstations without maintaining separate local gcloud installations.",
		"learnMore": [{
			"title": "Cloud Shell documentation",
			"url": "https://docs.cloud.google.com/shell/docs"
		}]
	},
	{
		"id": 50,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/50-designing-for-security-and-compliance",
		"stem": "Your application must process credit card transactions. You want to minimize the scope of Payment Card Industry (PCI) compliance without reducing the ability to analyze transactional data and trends related to the payment methods used.\n\nHow should you design the architecture?",
		"choices": [
			{
				"key": "A",
				"text": "Create a tokenizer service and store only tokenized data"
			},
			{
				"key": "B",
				"text": "Create separate projects that only process credit card data"
			},
			{
				"key": "C",
				"text": "Create separate subnetworks and isolate the components that process credit card data"
			},
			{
				"key": "D",
				"text": "Streamline the audit discovery phase by labeling all of the virtual machines (VMs) that process PCI data"
			},
			{
				"key": "E",
				"text": "Enable Logging export to Google BigQuery and use ACLs and views to scope the data shared with the auditor"
			}
		],
		"correct": "A",
		"explanation": "A properly implemented tokenization service substitutes tokens for primary account numbers and confines cardholder data to a tightly controlled flow. Systems outside that flow can analyze transactions using tokens and payment-method attributes without storing or transmitting the card numbers, which reduces PCI DSS assessment scope.",
		"learnMore": [{
			"title": "Limiting scope of compliance for PCI environments in Google Cloud",
			"url": "https://docs.cloud.google.com/architecture/limiting-compliance-scope-pci-environments-google-cloud"
		}, {
			"title": "Tokenizing sensitive cardholder data for PCI DSS",
			"url": "https://docs.cloud.google.com/architecture/tokenizing-sensitive-cardholder-data-for-pci-dss"
		}]
	},
	{
		"id": 51,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/51-designing-for-security-and-compliance",
		"stem": "You are deploying a highly confidential data-processing workload on Google Cloud. Your company’s compliance framework requires that cryptographic keys used to encrypt data at rest be generated and stored exclusively in a validated Hardware Security Module (HSM). You want to use a fully integrated, Google Cloud-managed service to manage these keys’ lifecycle and use. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Customer-Supplied Encryption Keys (CSEK) by providing your on-premises generated key with each API request."
			},
			{
				"key": "B",
				"text": "Import your on-premises HSM key material into a Cloud KMS key with the SOFTWARE protection level."
			},
			{
				"key": "C",
				"text": "Create a new key in Cloud Key Management Service (Cloud KMS) with the HSM protection level."
			},
			{
				"key": "D",
				"text": "Configure Cloud External Key Manager (Cloud EKM) to connect to your on-premises HSM."
			}
		],
		"correct": "C",
		"explanation": "Cloud KMS keys with the HSM protection level are generated, stored, and used for cryptographic operations in Cloud HSM’s validated hardware security modules, while Cloud KMS provides the managed key lifecycle and integration with Google Cloud services.",
		"learnMore": [{
			"title": "Cloud HSM | Cloud Key Management Service",
			"url": "https://docs.cloud.google.com/kms/docs/hsm"
		}, {
			"title": "Protection levels | Cloud Key Management Service",
			"url": "https://docs.cloud.google.com/kms/docs/protection-levels"
		}]
	},
	{
		"id": 52,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/52-ensuring-solution-and-operations-excellence",
		"stem": "You are deploying a single Cloud SQL for MySQL database that stores business-critical transaction data. You want to make sure the least possible amount of data is lost if a catastrophic failure occurs. Which two features should you implement?",
		"choices": [
			{
				"key": "A",
				"text": "Sharding"
			},
			{
				"key": "B",
				"text": "Read replicas"
			},
			{
				"key": "C",
				"text": "Binary logging"
			},
			{
				"key": "D",
				"text": "Automated backups"
			},
			{
				"key": "E",
				"text": "Semisynchronous replication"
			}
		],
		"correct": "CD",
		"explanation": "Cloud SQL for MySQL point-in-time recovery requires both automated backups and continuous binary logging. The backup provides the recovery base, and binary logs preserve transaction changes after that backup so the database can be restored to a selected point in time, minimizing data loss.",
		"learnMore": [{
			"title": "Perform point-in-time recovery (PITR) | Cloud SQL for MySQL",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/backup-recovery/pitr?hl=en"
		}, {
			"title": "Cloud SQL backups overview | Cloud SQL for MySQL",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/backup-recovery/backups"
		}]
	},
	{
		"id": 53,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/53-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "For this question, refer to the KnightMotives Automotive case study. KnightMotives has deployed its new Dealer Tools on Google Kubernetes Engine (GKE), and you are supporting performance of the GKE workloads. Some Pods are stateful.\n\nTo prevent these Pods from using an unlimited amount of CPU, you configured resource limits on the Deployments. You determined that the Pods were allocated too much CPU and, at times, consume drastically less. You want to optimize resource use while allowing maximum flexibility if load increases. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure resource requests per Deployment. Set resource requests slightly above the typical CPU usage observed during monitoring."
			},
			{
				"key": "B",
				"text": "Configure resource requests per Deployment. Ensure the requests are equal to the current limits."
			},
			{
				"key": "C",
				"text": "Enable vertical Pod autoscaling on each Deployment. Ensure the autoscaling mode is set to Auto."
			},
			{
				"key": "D",
				"text": "Enable horizontal Pod autoscaling on each Deployment. Ensure the minimum number of Pods is lower than the currently configured amount in the Deployment."
			}
		],
		"correct": "C",
		"explanation": "GKE Vertical Pod Autoscaling analyzes workload usage over time and automatically adjusts container CPU and memory resource requests and limits. Its Auto mode applies those adjustments as workload requirements change, which rightsizes over-allocated Pods while retaining capacity to adapt to higher usage. Horizontal Pod Autoscaling changes the number of Pod replicas rather than correcting per-Pod CPU allocation. Google Cloud: Vertical Pod autoscaling",
		"learnMore": [{
			"title": "Vertical Pod autoscaling | Google Kubernetes Engine",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/verticalpodautoscaler"
		}, {
			"title": "Scale container resource requests and limits | Google Kubernetes Engine",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/vertical-pod-autoscaling"
		}]
	},
	{
		"id": 54,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/54-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are migrating your on-premises solution to Google Cloud in multiple phases. You will use Cloud VPN to keep a connection between your on-premises systems and Google Cloud until the migration is complete. You need to ensure that all on-premises systems remain reachable during this time. How should you arrange your Google Cloud networking?",
		"choices": [
			{
				"key": "A",
				"text": "Use the same IP range on Google Cloud as you use on-premises"
			},
			{
				"key": "B",
				"text": "Use the same IP range on Google Cloud as you use on-premises for your primary IP range and use a secondary range that does not overlap with the range you use on-premises"
			},
			{
				"key": "C",
				"text": "Use an IP range on Google Cloud that does not overlap with the range you use on-premises"
			},
			{
				"key": "D",
				"text": "Use an IP range on Google Cloud that does not overlap with the range you use on-premises for your primary IP range and use a secondary range with the same IP range as you use on-premises"
			}
		],
		"correct": "C",
		"explanation": "Cloud VPN requires non-overlapping Google Cloud VPC and on-premises IP ranges for unambiguous routing. If the same subnet range exists in both places, routes for the on-premises range cannot be used through the VPN (or are ignored with dynamic routing), so traffic for that range stays within the VPC rather than reaching the on-premises systems.",
		"learnMore": [{
			"title": "Order of routes | Cloud VPN",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/order-of-routes"
		}, {
			"title": "Cloud VPN overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
		}]
	},
	{
		"id": 55,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/55-managing-implementation",
		"stem": "You are configuring a new regional environment for your business requirements. You intend to migrate more than 2 TB of data from the us-central1 region to the asia-southeast1 region. The transfer must take place as quickly as possible. If it is interrupted, the operation must continue from where it stopped and copy only new or changed objects. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use the gcloud storage cp command to copy the objects. Be careful to manage potential naming conflicts to ensure data integrity."
			},
			{
				"key": "B",
				"text": "Utilize Storage Transfer Service (STS) to migrate objects to the destination bucket in the target region. Once the transfer is complete, delete the original source bucket objects."
			},
			{
				"key": "C",
				"text": "Use the gcloud storage rsync --recursive command to replicate the source bucket to a new target bucket in the us-west1 region."
			},
			{
				"key": "D",
				"text": "Leverage Managed Service for Apache Airflow to orchestrate a data pipeline that copies objects from the source bucket to the destination bucket."
			}
		],
		"correct": "B",
		"explanation": "Storage Transfer Service is designed for large Cloud Storage bucket migrations and provides managed performance, reliability, and retry handling. It can resume a paused transfer operation from the point at which it was paused, and its transfers are incremental by default, so later runs transfer only objects that changed after the initial transfer.",
		"learnMore": [{
			"title": "Transfer between Cloud Storage buckets",
			"url": "https://docs.cloud.google.com/storage-transfer/docs/cloud-storage-to-cloud-storage"
		}, {
			"title": "Manage transfers",
			"url": "https://docs.cloud.google.com/storage-transfer/docs/manage-transfers"
		}]
	},
	{
		"id": 56,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/56-ensuring-solution-and-operations-excellence",
		"stem": "Mountkirk Games' gaming servers are failing to scale automatically as expected. Last month, they released a new feature that suddenly became very popular. A record number of users are attempting to use the service, but many are receiving 503 errors and experiencing very slow response times. What should they investigate first?",
		"choices": [
			{
				"key": "A",
				"text": "Verify that the database is online"
			},
			{
				"key": "B",
				"text": "Verify that the project quota hasn't been exceeded"
			},
			{
				"key": "C",
				"text": "Verify that the new feature code did not introduce any performance bugs"
			},
			{
				"key": "D",
				"text": "Verify that the load-testing team is not running their tool against production"
			}
		],
		"correct": "B",
		"explanation": "Compute Engine managed instance group autoscaling can fail to add instances when the project lacks quota for required resources, such as CPUs or VM instances. Insufficient capacity leaves the existing servers overloaded during a traffic spike, producing slow responses and HTTP 503 errors.",
		"learnMore": [{
			"title": "Understand autoscaler decisions",
			"url": "https://cloud.google.com/compute/docs/autoscaler/understanding-autoscaler-decisions"
		}, {
			"title": "Autoscaling groups of instances",
			"url": "https://cloud.google.com/compute/docs/autoscaler"
		}]
	},
	{
		"id": 57,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/57-designing-for-security-and-compliance",
		"stem": "Your organization stores sensitive data in a Cloud Storage bucket. Because of regulatory requirements, the company must be able to rotate the encryption key that protects the bucket’s data. The data will be processed in Managed Service for Apache Spark. You want to follow Google-recommended security practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a key with Cloud Key Management Service (KMS). Encrypt the data using the encrypt method of Cloud KMS."
			},
			{
				"key": "B",
				"text": "Create a key with Cloud Key Management Service (KMS). Set the encryption key on the bucket to the Cloud KMS key."
			},
			{
				"key": "C",
				"text": "Generate a GPG key pair. Encrypt the data using the GPG key. Upload the encrypted data to the bucket."
			},
			{
				"key": "D",
				"text": "Generate an AES-256 encryption key. Encrypt the data in the bucket using the customer-supplied encryption keys feature."
			}
		],
		"correct": "B",
		"explanation": "Cloud Storage supports customer-managed encryption keys (CMEKs) from Cloud Key Management Service. Configuring a Cloud KMS key as the bucket’s encryption key lets Cloud Storage perform server-side encryption while the organization controls key rotation, permissions, and lifecycle through Cloud KMS.",
		"learnMore": [{
			"title": "Customer-managed encryption keys | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/encryption/customer-managed-keys"
		}, {
			"title": "CMEK key rotation | Cloud Key Management Service",
			"url": "https://docs.cloud.google.com/kms/docs/cmek-rotation"
		}]
	},
	{
		"id": 58,
		"status": "Retired",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/58-managing-implementation",
		"stem": "Dress4Win has asked for your advice on migrating its on-premises MySQL deployment to the cloud.\n\nThey want to minimize downtime and performance impact on their on-premises solution during the migration.\n\nWhich approach should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": "Create a dump of the on-premises MySQL master server, and then shut it down, upload it to the cloud environment, and load into a new MySQL cluster."
			},
			{
				"key": "B",
				"text": "Setup a MySQL replica server/slave in the cloud environment, and configure it for asynchronous replication from the MySQL master server on-premises until cutover."
			},
			{
				"key": "C",
				"text": "Create a new MySQL cluster in the cloud, configure applications to begin writing to both on premises and cloud MySQL masters, and destroy the original cluster at cutover."
			},
			{
				"key": "D",
				"text": "Create a dump of the MySQL replica server into the cloud environment, load it into: Google Cloud Datastore, and configure applications to read/write to Cloud Datastore at cutover."
			}
		],
		"correct": "B",
		"explanation": "Asynchronous replication from the on-premises MySQL primary to a cloud replica keeps the cloud copy continuously synchronized while the existing deployment remains online. After replication catches up, applications can be redirected during a brief cutover, minimizing downtime and avoiding the consistency risks of simultaneous writes to separate masters. Google Cloud documents replication from an external MySQL server as a migration approach that achieves minimum downtime.",
		"learnMore": [{
			"title": "About replicating from an external server | Cloud SQL for MySQL",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/replication/external-server"
		}]
	},
	{
		"id": 59,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/59-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You need to establish a private connection between your Compute Engine instances and your on-premises data center. The connection must provide at least 20 Gbps, and you want to follow Google-recommended practices. How should you configure the connection?",
		"choices": [
			{
				"key": "A",
				"text": "Create a VPC and connect it to your on-premises data center using Dedicated Interconnect."
			},
			{
				"key": "B",
				"text": "Create a VPC and connect it to your on-premises data center using a single Cloud VPN."
			},
			{
				"key": "C",
				"text": "Create a Cloud Content Delivery Network (Cloud CDN) and connect it to your on-premises data center using Dedicated Interconnect."
			},
			{
				"key": "D",
				"text": "Create a Cloud Content Delivery Network (Cloud CDN) and connect it to your on-premises datacenter using a single Cloud VPN."
			}
		],
		"correct": "A",
		"explanation": "Dedicated Interconnect directly connects an on-premises network to Google’s network and supports capacity using one or more 10-Gbps circuits, so it can meet a 20-Gbps requirement. The connection is attached to a VPC network, which provides connectivity for Compute Engine instances. A single Cloud VPN tunnel does not provide comparable throughput, and Cloud CDN is not a hybrid private-connectivity service.",
		"learnMore": [{
			"title": "Dedicated Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/dedicated-overview"
		}, {
			"title": "Cloud VPN overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
		}]
	},
	{
		"id": 60,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/60-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company runs a stateless application on a Compute Engine instance. The application is heavily used during normal business hours and lightly used outside those hours. Users report that the application is slow during peak periods. You need to optimize the application's performance. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a snapshot of the existing disk. Create an instance template from the snapshot. Create an autoscaled managed instance group from the instance template."
			},
			{
				"key": "B",
				"text": "Create a snapshot of the existing disk. Create a custom image from the snapshot. Create an autoscaled managed instance group from the custom image."
			},
			{
				"key": "C",
				"text": "Create a custom image from the existing disk. Create an instance template from the custom image. Create an autoscaled managed instance group from the instance template."
			},
			{
				"key": "D",
				"text": "Create an instance template from the existing disk. Create a custom image from the instance template. Create an autoscaled managed instance group from the custom image."
			}
		],
		"correct": "C",
		"explanation": "An autoscaled managed instance group adds VM instances as workload demand rises and removes them as demand falls, which suits a stateless application with peak-hour load. Managed instance groups are created from an instance template; creating a custom image from the existing disk allows that template to reproduce the application’s VM configuration consistently.",
		"learnMore": [{
			"title": "Autoscaling groups of instances | Compute Engine | Google Cloud Documentation",
			"url": "https://cloud.google.com/compute/docs/autoscaler"
		}, {
			"title": "Create instance templates | Compute Engine | Google Cloud Documentation",
			"url": "https://cloud.google.com/compute/docs/instance-templates/create-instance-templates"
		}]
	},
	{
		"id": 61,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/61-designing-for-security-and-compliance",
		"stem": "A company has a Google Cloud project that uses BigQuery for data warehousing. It has a VPN tunnel between its on-premises environment and Google Cloud, configured with Cloud VPN. The security team wants to prevent data exfiltration by malicious insiders, compromised code, and accidental oversharing.\n\nWhat should the company do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure Private Google Access for on-premises only."
			},
			{
				"key": "B",
				"text": "Perform the following tasks: 1. Create a service account. 2. Give the BigQuery JobUser role and Storage Reader role to the service account. 3. Remove all other IAM access from the project."
			},
			{
				"key": "C",
				"text": "Configure VPC Service Controls and configure Private Google Access."
			},
			{
				"key": "D",
				"text": "Configure Private Google Access."
			}
		],
		"correct": "C",
		"explanation": "VPC Service Controls establishes a service perimeter around BigQuery and other supported Google-managed services, restricting access and data movement to mitigate exfiltration by insiders, compromised credentials or code, and unintended sharing. Private Google Access enables the on-premises private hosts, connected through Cloud VPN, to reach Google APIs within that protected perimeter.",
		"learnMore": [{
			"title": "Overview of VPC Service Controls",
			"url": "https://docs.cloud.google.com/vpc-service-controls/docs/overview"
		}, {
			"title": "Private Google Access with VPC Service Controls",
			"url": "https://docs.cloud.google.com/vpc-service-controls/docs/private-connectivity?hl=en"
		}]
	},
	{
		"id": 62,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/62-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "A small subset of API requests to your microservices-based application takes a very long time. You know that each API request can traverse many services.\n\nYou want to identify which service takes the longest in those situations. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set timeouts on your application so that you can fail requests faster"
			},
			{
				"key": "B",
				"text": "Send custom metrics for each of your requests to Cloud Monitoring"
			},
			{
				"key": "C",
				"text": "Use Cloud Monitoring to look for insights that show when your API latencies are high"
			},
			{
				"key": "D",
				"text": "Instrument your application with Cloud Trace in order to break down the request latencies at each microservice"
			}
		],
		"correct": "D",
		"explanation": "Cloud Trace is a distributed tracing system that captures request latency and spans for operations such as RPC calls. Instrumenting each microservice lets a single request be traced across services and its per-service durations compared, revealing the service responsible for the longest portion of the request.",
		"learnMore": [{
			"title": "Cloud Trace overview",
			"url": "https://cloud.google.com/trace/docs/overview"
		}, {
			"title": "Instrument for Cloud Trace",
			"url": "https://cloud.google.com/trace/docs/setup"
		}]
	},
	{
		"id": 63,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/63-designing-for-security-and-compliance",
		"stem": "You work with a data-warehousing team that performs data analysis. The team must process data from external partners, but that data contains personally identifiable information (PII). You need to process and store the data without storing any of the PIIE data. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a Dataflow pipeline to retrieve the data from the external sources. As part of the pipeline, use Sensitive Data Protection (DLP API) to remove any PII data. Store the result in BigQuery."
			},
			{
				"key": "B",
				"text": "Create a Dataflow pipeline to retrieve the data from the external sources. As part of the pipeline, store all non-PII data in BigQuery and store all PII data in a Cloud Storage bucket that has a retention policy set."
			},
			{
				"key": "C",
				"text": "Ask the external partners to upload all data on Cloud Storage. Configure Bucket Lock for the bucket. Create a Dataflow pipeline to read the data from the bucket. As part of the pipeline, use Sensitive Data Protection (DLP API) to remove any PII data. Store the result in BigQuery."
			},
			{
				"key": "D",
				"text": "Ask the external partners to import all data in your BigQuery dataset. Create a dataflow pipeline to copy the data into a new table. As part of the Dataflow bucket, skip all data in columns that have PII data"
			}
		],
		"correct": "A",
		"explanation": "Sensitive Data Protection (formerly Cloud DLP) can detect PII and apply de-identification transformations such as masking, replacement, or removal. Applying those transformations in a Dataflow ingestion pipeline before writing to BigQuery ensures that the stored warehouse output contains no PII, while retaining the non-sensitive data for analysis.",
		"learnMore": [{
			"title": "De-identifying sensitive data",
			"url": "https://docs.cloud.google.com/sensitive-data-protection/docs/deidentify-sensitive-data"
		}, {
			"title": "Using Sensitive Data Protection with BigQuery",
			"url": "https://docs.cloud.google.com/sensitive-data-protection/docs/dlp-bigquery"
		}]
	},
	{
		"id": 64,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/64-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A company develops rendering software that users can download from its website. The company has customers worldwide and wants to minimize latency for every customer while following Google-recommended practices.\n\nHow should the files be stored?",
		"choices": [
			{
				"key": "A",
				"text": "Save the files in a multi-region Cloud Storage bucket."
			},
			{
				"key": "B",
				"text": "Save the files in a regional Cloud Storage bucket, one bucket per zone of the region."
			},
			{
				"key": "C",
				"text": "Save the files in multiple regional Cloud Storage buckets, one bucket per zone per region."
			},
			{
				"key": "D",
				"text": "Save the files in multiple multi-region Cloud Storage buckets, one bucket per multi-region."
			}
		],
		"correct": "D",
		"explanation": "Cloud Storage recommends multi-region bucket locations for cross-geography data access and content serving. Storing the downloadable content in a multi-region bucket for each multi-region places it across the major geographic areas, supporting low-latency access for global customers.",
		"learnMore": [{
			"title": "Cloud Storage bucket locations",
			"url": "https://docs.cloud.google.com/storage/docs/bucket-locations"
		}]
	},
	{
		"id": 65,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/65-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company has chosen to make a major revision to its API to provide better experiences for its developers. It must keep the old API version available and deployable while allowing new customers and testers to try the new API. It wants to retain the same SSL and DNS records to serve both APIs.\n\nWhat should it do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure a new load balancer for the new version of the API"
			},
			{
				"key": "B",
				"text": "Reconfigure old clients to use a new endpoint for the new API"
			},
			{
				"key": "C",
				"text": "Have the old API forward traffic to the new API based on the path"
			},
			{
				"key": "D",
				"text": "Use separate backend pools for each API path behind the load balancer"
			}
		],
		"correct": "D",
		"explanation": "A URL map on an HTTPS/Application Load Balancer can route requests by URL path to different backend services while retaining one frontend IP address, DNS name, and SSL configuration. Assigning each API path to its own backend pool enables the old and new API versions to remain independently available and deployable.",
		"learnMore": [{
			"title": "URL maps overview | Cloud Load Balancing",
			"url": "https://docs.cloud.google.com/load-balancing/docs/url-map-concepts"
		}]
	},
	{
		"id": 66,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/66-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company and one of its partners each own a Google Cloud project in separate organizations. Your company’s project (prj-a) runs in Virtual Private Cloud (vpc-a). The partner’s project (prj-b) runs in vpc-b. Two instances run in vpc-a, and one instance runs in vpc-b. The subnets defined in the two VPCs do not overlap. You need to ensure that every instance can communicate with the others through internal IP addresses while minimizing latency and maximizing throughput. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set up a network peering between vpc-a and vpc-b."
			},
			{
				"key": "B",
				"text": "Set up a VPN between vpc-a and vpc-b using Cloud VPN."
			},
			{
				"key": "C",
				"text": "Configure IAP TCP forwarding on the instance in vpc-b, and then launch the following gcloud command from one of the instances in vpc-a gcloud: gcloud compute start-iap-tunnel INSTANCE_NAME_IN_VPC_8 22 \\ --local-host-port=localhost:22"
			},
			{
				"key": "D",
				"text": "Create an additional instance in vpc-a. 2. Create an additional instance in vpc-b. 3. Install OpenVPN in newly created instances. 4. Configure a VPN tunnel between vpc-a and vpc-b with the help of OpenVPN."
			}
		],
		"correct": "A",
		"explanation": "VPC Network Peering connects VPC networks across different projects and organizations and exchanges private subnet routes when their address ranges do not overlap. It provides internal-IP connectivity, and peering traffic has the same latency and throughput as traffic within a single VPC.",
		"learnMore": [{
			"title": "VPC Network Peering",
			"url": "https://cloud.google.com/vpc/docs/vpc-peering"
		}, {
			"title": "Set up and manage VPC Network Peering",
			"url": "https://cloud.google.com/vpc/docs/using-vpc-peering"
		}]
	},
	{
		"id": 67,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/67-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A retail company’s most critical application is its online payment-processing system. The business requires that the system survive a complete zonal outage while minimizing cost. You need a design that can handle a zonal failure. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy the application in an active-active configuration using managed instance groups (MIGs) in two different regions, fronted by a global external Application Load Balancer and backed by a multi-regional database like Spanner."
			},
			{
				"key": "B",
				"text": "Deploy the application on a regional MIG to provide high availability across multiple zones in the primary region."
			},
			{
				"key": "C",
				"text": "Configure the regional MIG to use only Spot VMs to aggressively minimize operational costs while maintaining high availability."
			},
			{
				"key": "D",
				"text": "Deploy the application on Compute Engine instances across multiple regions, and rely on daily snapshots for recovery to achieve the lowest possible cost."
			}
		],
		"correct": "B",
		"explanation": "A regional managed instance group distributes application instances across multiple zones in the same region, protecting the workload from a zonal failure because instances in the remaining zones can continue serving traffic. This provides the required zonal resilience without the additional cost and complexity of an active-active multi-region architecture.",
		"learnMore": [{
			"title": "About regional MIGs",
			"url": "https://cloud.google.com/compute/docs/instance-groups/regional-migs"
		}]
	},
	{
		"id": 68,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/68-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are deploying an application to Google Cloud as part of a system. The Google Cloud application must communicate, over a private network, with applications in a non-Google Cloud environment. The anticipated average throughput is 200 kbps.\n\nThe business requires:\n\n99.99% system availability\n\nCost optimization\n\nYou need to design connectivity between the locations to satisfy these business requirements. What should you provision?",
		"choices": [
			{
				"key": "A",
				"text": "An HA Cloud VPN gateway connected with two tunnels to an on-premises VPN gateway."
			},
			{
				"key": "B",
				"text": "A Classic Cloud VPN gateway connected with two tunnels to an on-premises VPN gateway."
			},
			{
				"key": "C",
				"text": "Two HA Cloud VPN gateways connected to two on-premises VPN gateways. Configure each HA Cloud VPN gateway to have two tunnels, each connected to different on-premises VPN gateways."
			},
			{
				"key": "D",
				"text": "A Classic Cloud VPN gateway connected with one tunnel to an on-premises VPN gateway."
			}
		],
		"correct": "A",
		"explanation": "HA VPN can provide a 99.99% availability SLA when VPN tunnels are configured on both interfaces of the HA VPN gateway. A pair of tunnels to the on-premises peer provides the required redundant connectivity with fewer billed gateway and tunnel resources than deploying two HA VPN gateways and four tunnels. Classic VPN provides a 99.9% SLA, so it does not meet the availability requirement.",
		"learnMore": [{
			"title": "Cloud VPN overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
		}, {
			"title": "HA VPN topologies",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies"
		}]
	},
	{
		"id": 69,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/69-ensuring-solution-and-operations-excellence",
		"stem": "As part of Dress4Win’s cloud-migration plans, they want to establish a managed logging and monitoring system to handle spikes in traffic load. They want to ensure that:\n\nThe infrastructure can be notified when it must scale up or down to accommodate usage ebbing and flowing throughout the day.\n\nTheir administrators are automatically notified when the application reports errors.\n\nThey can filter aggregated logs to debug one part of the application across many hosts.\n\nWhich Google Stackdriver features should they use?",
		"choices": [
			{
				"key": "A",
				"text": "Logging, Alerts, Insights, Debug"
			},
			{
				"key": "B",
				"text": "Monitoring, Trace, Debug, Logging"
			},
			{
				"key": "C",
				"text": "Monitoring, Logging, Alerts, Error Reporting"
			},
			{
				"key": "D",
				"text": "Monitoring, Logging, Debug, Error Report"
			}
		],
		"correct": "C",
		"explanation": "Cloud Monitoring provides metric monitoring and alerting policies for changing load conditions. Cloud Logging aggregates, searches, and filters log data across infrastructure. Alerts deliver notifications to administrators, and Error Reporting aggregates and identifies application errors.",
		"learnMore": [{
			"title": "Google Cloud Observability documentation",
			"url": "https://docs.cloud.google.com/stackdriver/docs/observability"
		}, {
			"title": "Alerting overview",
			"url": "https://docs.cloud.google.com/monitoring/alerts"
		}]
	},
	{
		"id": 70,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/70-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company runs a Kubernetes application that retrieves messages from Pub/Sub and writes them to Filestore. Because the application is simple, it was deployed as one pod. The infrastructure team analyzed Pub/Sub metrics and found that the application cannot process messages in real time; most wait minutes before processing. You need to scale the I/O-intensive elaboration process. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use kubectl autoscale deployment APP_NAME --max 6 --min 2 --cpu-percent 50 to configure Kubernetes autoscaling deployment."
			},
			{
				"key": "B",
				"text": "Configure a Kubernetes autoscaling deployment based on the subscription/push_request_latencies metric."
			},
			{
				"key": "C",
				"text": "Use the --enable-autoscaling flag when you create the Kubernetes cluster."
			},
			{
				"key": "D",
				"text": "Configure a Kubernetes autoscaling deployment based on the subscription/num_undelivered_messages metric."
			}
		],
		"correct": "D",
		"explanation": "A Horizontal Pod Autoscaler should scale the consumer deployment from the Pub/Sub subscription backlog. subscription/num_undelivered_messages reports the number of unacknowledged messages waiting in the subscription, directly indicating that consumers are not keeping up. It is more suitable than CPU utilization for an I/O-intensive workload, because CPU usage may not reflect processing saturation.",
		"learnMore": [{
			"title": "Optimize Pod autoscaling based on metrics | Google Kubernetes Engine",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/tutorials/autoscaling-metrics"
		}]
	},
	{
		"id": 71,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/71-designing-for-security-and-compliance",
		"stem": "You need to ensure that Dress4Win’s sales and tax records stay available for occasional auditor review for at least 10 years.\n\nCost optimization is the highest priority.\n\nWhich cloud services should you select?",
		"choices": [
			{
				"key": "A",
				"text": "Google Cloud Storage Coldline to store the data, and gsutil to access the data."
			},
			{
				"key": "B",
				"text": "Google Cloud Storage Nearline to store the data, and gsutil to access the data."
			},
			{
				"key": "C",
				"text": "Google Bigtabte with US or EU as location to store the data, and gcloud to access the data."
			},
			{
				"key": "D",
				"text": "BigQuery to store the data, and a web server cluster in a managed instance group to access the data. Google Cloud SQL mirrored across two distinct regions to store the data, and a Redis cluster in a managed instance group to access the data."
			}
		],
		"correct": "A",
		"explanation": "Cloud Storage Coldline is a very-low-cost, highly durable storage class for data that is read or modified at most once per quarter. Its 90-day minimum storage duration is compatible with 10-year retention, and objects can be retrieved with gsutil. Nearline is designed for data accessed about once per month, while database and compute services introduce unnecessary cost for long-term, infrequently viewed records.",
		"learnMore": [{
			"title": "Cloud Storage storage classes",
			"url": "https://cloud.google.com/storage/docs/storage-classes"
		}]
	},
	{
		"id": 72,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/72-designing-for-security-and-compliance",
		"stem": "All Compute Engine instances in your VPC must be able to connect to an Active Directory server on specified ports. No other traffic leaving the instances is permitted. You want to enforce this with VPC firewall rules.\n\nHow should you configure the firewall rules?",
		"choices": [
			{
				"key": "A",
				"text": "Create an egress rule with priority 1000 to deny all traffic for all instances. Create another egress rule with priority 100 to allow the Active Directory traffic for all instances."
			},
			{
				"key": "B",
				"text": "Create an egress rule with priority 100 to deny all traffic for all instances. Create another egress rule with priority 1000 to allow the Active Directory traffic for all instances."
			},
			{
				"key": "C",
				"text": "Create an egress rule with priority 1000 to allow the Active Directory traffic. Rely on the implied deny egress rule with priority 100 to block all traffic for all instances."
			},
			{
				"key": "D",
				"text": "Create an egress rule with priority 100 to allow the Active Directory traffic. Rely on the implied deny egress rule with priority 1000 to block all traffic for all instances."
			}
		],
		"correct": "A",
		"explanation": "Google Cloud VPC firewall rules evaluate lower numeric priorities before higher numeric priorities. An egress allow rule at priority 100 for the required Active Directory ports takes precedence over a deny-all egress rule at priority 1000. This allows the required connections and denies all other egress traffic. The implied egress action is allow, so it cannot be used to block remaining traffic.",
		"learnMore": [{
			"title": "VPC firewall rules",
			"url": "https://cloud.google.com/firewall/docs/firewalls"
		}]
	},
	{
		"id": 73,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/73-designing-and-planning-a-cloud-solution-architecture",
		"stem": "For this question, refer to the Dress4Win case study. You want to make sure that your on-premises architecture satisfies business requirements before migrating your solution.\n\nWhich change should you make to the on-premises architecture?",
		"choices": [
			{
				"key": "A",
				"text": "Replace RabbitMQ with Google Pub/Sub."
			},
			{
				"key": "B",
				"text": "Downgrade MySQL to v5.7, which is supported by Cloud SQL for MySQL."
			},
			{
				"key": "C",
				"text": "Resize compute resources to match predefined Compute Engine machine types."
			},
			{
				"key": "D",
				"text": "Containerize the micro-services and host them in Google Kubernetes Engine."
			}
		],
		"correct": "C",
		"explanation": "Sizing on-premises compute resources to align with predefined Compute Engine machine types makes the workload’s CPU and memory requirements directly portable to the target virtual-machine configurations. Compute Engine predefined machine types provide fixed vCPU and memory combinations, so aligning resource sizing before migration helps validate that the target environment can meet the workload requirements.",
		"learnMore": [{
			"title": "General-purpose machine family for Compute Engine",
			"url": "https://docs.cloud.google.com/compute/docs/general-purpose-machines"
		}]
	},
	{
		"id": 74,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/74-designing-for-security-and-compliance",
		"stem": "Your company collects all web-traffic data in Google Analytics 360 and stores it in BigQuery. Each country has a separate dataset, and every dataset contains multiple tables.\n\nYou want analysts in each country to view and query data only for their own country.\n\nHow should you configure the access rights?",
		"choices": [
			{
				"key": "A",
				"text": "Create a group per country. Add analysts to their respective country-groups. Create a single group 'all_analysts', and add all country-groups as members. Grant the 'all_analysts' group the IAM role of BigQuery jobUser. Share the appropriate dataset with view access with each respective analyst country-group."
			},
			{
				"key": "B",
				"text": "Create a group per country. Add analysts to their respective country-groups. Create a single group 'all_analysts', and add all country-groups as members. Grant the 'all_analysts' group the IAM role of BigQuery jobUser. Share the appropriate tables with view access with each respective analyst country-group."
			},
			{
				"key": "C",
				"text": "Create a group per country. Add analysts to their respective country-groups. Create a single group 'all_analysts', and add all country-groups as members. Grant the 'all_analysts' group the IAM role of BigQuery dataViewer. Share the appropriate dataset with view access with each respective analyst country- group."
			},
			{
				"key": "D",
				"text": "Create a group per country. Add analysts to their respective country-groups. Create a single group 'all_analysts', and add all country-groups as members. Grant the 'all_analysts' group the IAM role of BigQuery dataViewer. Share the appropriate table with view access with each respective analyst country-group."
			}
		],
		"correct": "A",
		"explanation": "Running queries requires permission to create BigQuery jobs, and reading the data requires read access. Granting the combined analyst group the BigQuery Job User role allows its members to create query jobs, while granting each country-specific group view access to only its corresponding dataset allows access to all tables in that dataset and prevents access to other countries’ datasets.",
		"learnMore": []
	},
	{
		"id": 75,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/75-designing-for-security-and-compliance",
		"stem": "Your company sends batches of sensitive transaction data from its application-server VMs to Cloud Pub/Sub for processing and storage. What is the Google-recommended method for the application to authenticate to the required Google Cloud services?",
		"choices": [
			{
				"key": "A",
				"text": "Ensure that VM service accounts are granted the appropriate Cloud Pub/Sub IAM roles."
			},
			{
				"key": "B",
				"text": "Ensure that VM service accounts do not have access to Cloud Pub/Sub, and use VM access scopes to grant the appropriate Cloud Pub/Sub IAM roles."
			},
			{
				"key": "C",
				"text": "Generate an OAuth2 access token for accessing Cloud Pub/Sub, encrypt it, and store it in Cloud Storage for access from each VM."
			},
			{
				"key": "D",
				"text": "Create a gateway to Cloud Pub/Sub using a Cloud Run function, and grant the Cloud Run function service account the appropriate Cloud Pub/Sub IAM roles."
			}
		],
		"correct": "A",
		"explanation": "Applications running on Compute Engine VMs should authenticate by using the attached service account through Application Default Credentials. The service account must receive only the Cloud Pub/Sub IAM roles required for the workload, which authorizes it to publish or otherwise access Pub/Sub resources.",
		"learnMore": [{
			"title": "How Application Default Credentials works",
			"url": "https://docs.cloud.google.com/docs/authentication/application-default-credentials"
		}, {
			"title": "Authenticate to Compute Engine",
			"url": "https://docs.cloud.google.com/compute/docs/authentication"
		}]
	},
	{
		"id": 76,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/76-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company anticipates a sharp growth in both the number and size of Apache Spark and Hadoop jobs run in its local data center. You want to use the cloud to scale for this upcoming demand with the least operational effort and code changes possible.\n\nWhich product should you use?",
		"choices": [
			{
				"key": "A",
				"text": "Google Cloud Dataflow"
			},
			{
				"key": "B",
				"text": "Managed Service for Apache Spark"
			},
			{
				"key": "C",
				"text": "Google Compute Engine"
			},
			{
				"key": "D",
				"text": "Google Kubernetes Engine"
			}
		],
		"correct": "B",
		"explanation": "Managed Service for Apache Spark is a fully managed Apache Spark and Apache Hadoop service. It provisions, manages, monitors, and scales clusters for existing Spark and Hadoop workloads, minimizing both cluster-administration effort and application changes.",
		"learnMore": [{
			"title": "Dataproc FAQ",
			"url": "https://docs.cloud.google.com/dataproc/docs/resources/faq"
		}]
	},
	{
		"id": 77,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/77-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A custom C++ application runs the company's test suite throughout the day on Linux virtual machines. The complete suite requires several hours to finish and runs on a limited number of on-premises servers reserved for testing. The company wants to move its testing infrastructure to the cloud to reduce the time required to fully test a system change, while making as few changes to the tests as possible.\n\nWhich cloud infrastructure should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": "Google Compute Engine unmanaged instance groups and Network Load Balancer"
			},
			{
				"key": "B",
				"text": "Google Compute Engine managed instance groups with auto-scaling"
			},
			{
				"key": "C",
				"text": "Managed Service for Apache Spark to run Apache Hadoop jobs to process each test"
			},
			{
				"key": "D",
				"text": "Google App Engine with Cloud Logging"
			}
		],
		"correct": "B",
		"explanation": "Compute Engine managed instance groups with autoscaling run identical Linux VM test workers from an instance template and automatically add capacity as workload demand increases. This enables parallel execution of the existing C++ tests with little application change, reducing full-suite completion time. Managed instance groups provide autoscaling; unmanaged instance groups require the VM fleet to be managed manually.",
		"learnMore": [{
			"title": "Autoscaling groups of instances | Compute Engine",
			"url": "https://docs.cloud.google.com/compute/docs/autoscaler"
		}, {
			"title": "Instance groups | Compute Engine",
			"url": "https://docs.cloud.google.com/compute/docs/instance-groups?hl=en"
		}]
	},
	{
		"id": 78,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/78-designing-for-security-and-compliance",
		"stem": "The JencoMart security team requires that all Google Cloud Platform infrastructure be deployed under a least-privilege model, with administrative separation of duties between production and development resources.\n\nWhich Google domain and project structure should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": "Create two G Suite accounts to manage users: one for development/test/staging and one for production. Each account should contain one project for every application"
			},
			{
				"key": "B",
				"text": "Create two G Suite accounts to manage users: one with a single project for all development applications and one with a single project for all production applications"
			},
			{
				"key": "C",
				"text": "Create a single G Suite account to manage users with each stage of each application in its own project"
			},
			{
				"key": "D",
				"text": "Create a single G Suite account to manage users with one project for the development/test/staging environment and one project for the production environment"
			}
		],
		"correct": "C",
		"explanation": "A single organizational domain with a separate project for every application stage provides distinct IAM policy boundaries for development, test, staging, and production resources. Project-level role assignments can limit administrators to only their assigned environment and application, supporting least privilege and separation of duties. Google Cloud identifies projects as core organizational units for resources and permissions, and IAM enables granular access to specific resources.",
		"learnMore": [{
			"title": "About the Google Cloud resource hierarchy",
			"url": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
		}, {
			"title": "Access control for projects with IAM",
			"url": "https://cloud.google.com/resource-manager/docs/access-control-proj"
		}]
	},
	{
		"id": 79,
		"status": "Retired",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/79-managing-implementation",
		"stem": "Dress4Win wants to become familiar with deploying applications to the cloud by quickly deploying some applications as-is. They have requested your recommendation.\n\nWhat should you advise?",
		"choices": [
			{
				"key": "A",
				"text": "Identify self-contained applications with external dependencies as a first move to the cloud."
			},
			{
				"key": "B",
				"text": "Identify enterprise applications with internal dependencies and recommend these as a first move to the cloud."
			},
			{
				"key": "C",
				"text": "Suggest moving their in-house databases to the cloud and continue serving requests to on-premise applications."
			},
			{
				"key": "D",
				"text": "Recommend moving their message queuing servers to the cloud and continue handling requests to on-premise applications."
			}
		],
		"correct": "A",
		"explanation": "Self-contained applications are suitable early candidates for an as-is, lift-and-shift migration because their limited scope reduces migration complexity and risk. Moving shared databases or messaging infrastructure ahead of the applications that use them creates hybrid dependencies, and enterprise applications with internal dependencies require more planning and coordination.",
		"learnMore": [{
			"title": "What is cloud migration? Strategy and process",
			"url": "https://cloud.google.com/learn/cloud-migration"
		}]
	},
	{
		"id": 80,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/80-ensuring-solution-and-operations-excellence",
		"stem": "A few days after JencoMart migrates its user-credentials database to Google Cloud Platform and shuts down the old server, the new database server stops responding to SSH connections. It is still correctly serving database requests to the application servers.\n\nWhat three steps should you take to diagnose the problem?",
		"choices": [
			{
				"key": "A",
				"text": "Delete the virtual machine (VM) and disks and create a new one"
			},
			{
				"key": "B",
				"text": "Delete the instance, attach the disk to a new VM, and investigate"
			},
			{
				"key": "C",
				"text": "Take a snapshot of the disk and connect to a new machine to investigate"
			},
			{
				"key": "D",
				"text": "Check inbound firewall rules for the network the machine is connected to"
			},
			{
				"key": "E",
				"text": "Connect the machine to another network with very simple firewall rules and investigate"
			},
			{
				"key": "F",
				"text": "Print the Serial Console output for the instance for troubleshooting, activate the interactive console, and investigate"
			}
		],
		"correct": "CDF",
		"explanation": "A VM that continues serving production traffic should be diagnosed without deleting it or detaching its active boot disk. Check ingress firewall rules for SSH access, create a snapshot for isolated investigation on a separate VM, and use serial-port output plus interactive serial-console access to diagnose operating-system or network issues when SSH is unavailable.",
		"learnMore": [{
			"title": "Troubleshooting SSH errors | Compute Engine | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/compute/docs/troubleshooting/troubleshooting-ssh-errors"
		}, {
			"title": "Troubleshooting using the serial console | Compute Engine | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/compute/docs/troubleshooting/troubleshooting-using-serial-console"
		}]
	},
	{
		"id": 81,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/81-designing-for-security-and-compliance",
		"stem": "Refer to the Dress4Win case study for this question.\n\nYou are responsible for securing data that Dress4Win stores in Cloud Storage. You have already created Google Groups and added the appropriate users to those groups. Follow Google best practices and implement the simplest design that meets the requirements.\n\nConsidering Dress4Win's business and technical requirements, what should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Assign custom IAM roles to the Google Groups you created in order to enforce security requirements. Encrypt data with a customer-supplied encryption key when storing files in Cloud Storage."
			},
			{
				"key": "B",
				"text": "Assign custom IAM roles to the Google Groups you created in order to enforce security requirements. Enable default storage encryption before storing files in Cloud Storage."
			},
			{
				"key": "C",
				"text": "Assign predefined IAM roles to the Google Groups you created in order to enforce security requirements. Utilize Google's default encryption at rest when storing files in Cloud Storage."
			},
			{
				"key": "D",
				"text": "Assign predefined IAM roles to the Google Groups you created in order to enforce security requirements. Ensure that the default Cloud KMS key is set before storing files in Cloud Storage."
			}
		],
		"correct": "C",
		"explanation": "Predefined Cloud Storage IAM roles can be granted to Google Groups to provide the needed permissions using standard, least-privilege role definitions. Cloud Storage automatically performs server-side encryption at rest with Google-managed keys, with no setup or configuration required; customer-supplied keys and Cloud KMS keys are appropriate only when additional customer-controlled key-management requirements exist.",
		"learnMore": [{
			"title": "IAM roles for Cloud Storage",
			"url": "https://cloud.google.com/storage/docs/access-control/iam-roles"
		}, {
			"title": "Standard Cloud Storage encryption",
			"url": "https://cloud.google.com/storage/docs/encryption/default-keys"
		}]
	},
	{
		"id": 82,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/82-designing-for-security-and-compliance",
		"stem": "You must upgrade the EHR connection to meet its requirements. The redesigned connection must support business-critical needs while meeting the same network and security policy requirements. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Add a new Dedicated Interconnect connection."
			},
			{
				"key": "B",
				"text": "Upgrade the bandwidth on the Dedicated Interconnect connection to 100 G."
			},
			{
				"key": "C",
				"text": "Add three new Cloud VPN connections."
			},
			{
				"key": "D",
				"text": "Add a new Carrier Peering connection."
			}
		],
		"correct": "A",
		"explanation": "A Dedicated Interconnect connection cannot be upgraded in place to a higher link type. Moving to 100 Gbps requires provisioning a new 100-Gbps Dedicated Interconnect connection alongside the existing connection and migrating traffic to it. This retains the private, high-availability Interconnect architecture appropriate for business-critical workloads.",
		"learnMore": [{
			"title": "Modify Dedicated Interconnect connections",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/how-to/dedicated/modifying-interconnects"
		}, {
			"title": "Dedicated Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/dedicated-overview"
		}]
	},
	{
		"id": 83,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/83-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are responsible for architecting a critical ecommerce application. The application's web frontends run on Compute Engine instances deployed across multiple zones in one region. The architecture must be highly available and self-healing. If a zone becomes unavailable, the system must automatically recreate the lost capacity in the remaining available zones. To maximize efficiency, ensure that every provisioned compute resource actively handles traffic during normal operations, and that user traffic is automatically and seamlessly routed away from any failed instance or zone. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure a regional external Application Load Balancer with a primary regional managed instance group (MIG) as its backend service, and configure a second regional MIG as a failover backend."
			},
			{
				"key": "B",
				"text": "Create a single regional unmanaged instance group spanning all three zones. Place a regional external Application Load Balancer in front of the group, and configure its backend service with a health check."
			},
			{
				"key": "C",
				"text": "Create a single regional managed instance group (MIG) configured to span all three zones. Place a regional external Application Load Balancer in front of the MIG, and configure its backend service with a health check."
			},
			{
				"key": "D",
				"text": "Create three separate zonal managed instance groups (MIGs), and use Cloud DNS with weighted routing to distribute traffic across the public IP address of an instance in each MIG."
			}
		],
		"correct": "C",
		"explanation": "A regional managed instance group distributes managed VMs across multiple zones in a region and provides managed recovery for failed instances. A regional external Application Load Balancer uses backend health checks to make only healthy instances eligible for new requests, automatically steering traffic away from unhealthy instances or a failed zone. This uses all healthy instances as active backend capacity instead of reserving an idle failover group.",
		"learnMore": [{
			"title": "About regional MIGs",
			"url": "https://docs.cloud.google.com/compute/docs/instance-groups/regional-migs"
		}, {
			"title": "Instance groups",
			"url": "https://docs.cloud.google.com/compute/docs/instance-groups"
		}]
	},
	{
		"id": 84,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/84-designing-for-security-and-compliance",
		"stem": "As part of its new application experience, Dress4Wm lets customers upload images of themselves.\n\nEach customer has exclusive control over who can view these images.\n\nCustomers must be able to upload images with minimal latency and see their images quickly on the main application page when they log in.\n\nWhich configuration should Dress4Win use?",
		"choices": [
			{
				"key": "A",
				"text": "Store image files in a Google Cloud Storage bucket. Use Google Cloud Datastore to maintain metadata that maps each customer's ID and their image files."
			},
			{
				"key": "B",
				"text": "Store image files in a Google Cloud Storage bucket. Add custom metadata to the uploaded images in Cloud Storage that contains the customer's unique ID."
			},
			{
				"key": "C",
				"text": "Use a distributed file system to store customers' images. As storage needs increase, add more persistent disks and/or nodes. Assign each customer a unique ID, which sets each file's owner attribute, ensuring privacy of images."
			},
			{
				"key": "D",
				"text": "Use a distributed file system to store customers' images. As storage needs increase, add more persistent disks and/or nodes. Use a Google Cloud SQL database to maintain metadata that maps each customer's ID to their image files."
			}
		],
		"correct": "A",
		"explanation": "Cloud Storage is a managed object store suited to storing and serving image files. Firestore in Datastore mode provides a scalable, high-performance NoSQL store for application data, so it can maintain an efficient customer-ID-to-image-object mapping for fast retrieval at login. Custom object metadata is descriptive data rather than an access-control mechanism; viewing rights must be enforced through the application and Cloud Storage IAM or ACL configuration.",
		"learnMore": [{
			"title": "Datastore Overview",
			"url": "https://docs.cloud.google.com/datastore/docs/concepts/overview?hl=en"
		}, {
			"title": "Cloud Storage Object Metadata",
			"url": "https://docs.cloud.google.com/storage/docs/metadata?hl=en"
		}]
	},
	{
		"id": 85,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/85-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your machine learning (ML) engineers rely on self-hosted Jupyter notebooks for work such as data preparation, model training, and fine-tuning. The operations team subsequently deploys these models across various environments. You want to give ML engineers maximum flexibility, encourage collaboration through a common toolset, and use Google Cloud’s scalability while adhering to Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use AutoML for machine learning and Cloud Deploy for model deployment."
			},
			{
				"key": "B",
				"text": "Use Colab Enterprise for machine learning and DevOps for model deployment."
			},
			{
				"key": "C",
				"text": "Use Gemini Enterprise Agent Platform for machine learning and machine learning operations (MLOps) for model deployment."
			},
			{
				"key": "D",
				"text": "Use TensorFlow for machine learning and Cloud Deploy for model deployment."
			}
		],
		"correct": "C",
		"explanation": "Gemini Enterprise Agent Platform provides a unified platform for data engineering, data science, and ML engineering workflows, enabling teams to collaborate with a common toolset and use Google Cloud’s scalable infrastructure. Its end-to-end MLOps capabilities support automating and scaling the ML lifecycle, including model deployment and management.",
		"learnMore": [{
			"title": "Introduction to Gemini Enterprise Agent Platform",
			"url": "https://cloud.google.com/ai-platform/docs?o=7639"
		}]
	},
	{
		"id": 86,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/86-designing-and-planning-a-cloud-solution-architecture",
		"stem": "For this item, refer to the Helicopter Racing League (HRL) case study. HRL needs a cost-effective way to store race data, including telemetry. It must retain all historical records, train models using only the prior season’s data, and accommodate growth in both data volume and the information collected. You must propose a data solution. Based on HRL’s business requirements and the objectives stated by CEO S. Hawke, what should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Firestore for its scalable and flexible document-based database. Use collections to aggregate race data by season and event."
			},
			{
				"key": "B",
				"text": "Use Cloud Spanner for its scalability and ability to version schemas with zero downtime. Split race data using season as a primary key."
			},
			{
				"key": "C",
				"text": "Use BigQuery for its scalability and ability to add columns to a schema. Partition race data based on season."
			},
			{
				"key": "D",
				"text": "Use Cloud SQL for its ability to automatically manage storage increases and compatibility with MySQL. Use separate database instances for each season."
			}
		],
		"correct": "C",
		"explanation": "BigQuery is a scalable analytical data warehouse suited to retaining and querying growing telemetry datasets. Its table schemas can be extended with additional columns as new data attributes are collected. Partitioning race data by season allows model-training queries to filter to the prior season while retaining historical records; partition pruning skips nonmatching partitions, reducing scanned data and query cost.",
		"learnMore": [{
			"title": "BigQuery: Modifying table schemas",
			"url": "https://docs.cloud.google.com/bigquery/docs/managing-table-schemas"
		}, {
			"title": "BigQuery: Introduction to partitioned tables",
			"url": "https://docs.cloud.google.com/bigquery/docs/partitioned-tables"
		}]
	},
	{
		"id": 87,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/87-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your employer, a financial services company, recently acquired a popular fintech startup. The startup's core application is a monolithic Python application running on a managed instance group of Compute Engine virtual machines with one large PostgreSQL database. Your development team faces slow deployment cycles, and the monolithic architecture of the startup's core application makes integrating new ML-powered fraud-detection models difficult. You need a long-term strategy that increases developer agility and positions the company to use Google Cloud's advanced data and AI capabilities for future innovation. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy the ML fraud detection model to an Agent Platform endpoint. Create a REST API for the model and modify the monolithic Python application to call this endpoint for real-time fraud analysis."
			},
			{
				"key": "B",
				"text": "Containerize the application, deploy it to Google Kubernetes Engine (GKE), and migrate the PostgreSQL database to Cloud SQL for PostgreSQL."
			},
			{
				"key": "C",
				"text": "Propose a phased, event-driven migration to a microservices architecture. Use Pub/Sub for asynchronous communication and deploy the fraud models on Agent Platform endpoints."
			},
			{
				"key": "D",
				"text": "Migrate the PostgreSQL database to Cloud SQL for PostgreSQL. Replicate the data into BigQuery using Datastream, and then train and deploy the fraud detection models directly within BigQuery using BigQuery ML."
			}
		],
		"correct": "C",
		"explanation": "A phased migration to microservices lets teams deploy and evolve business capabilities independently instead of releasing a tightly coupled monolith. Pub/Sub provides asynchronous, decoupled event communication between services, allowing fraud-detection and future data consumers to be added without tightly integrating them into the original application. Agent Platform endpoints provide managed online model deployment and prediction serving.",
		"learnMore": [{
			"title": "What is Pub/Sub?",
			"url": "https://docs.cloud.google.com/pubsub/docs/overview"
		}, {
			"title": "Event-driven architecture with Pub/Sub",
			"url": "https://docs.cloud.google.com/solutions/event-driven-architecture-pubsub"
		}]
	},
	{
		"id": 88,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/88-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company is creating a new architecture to support its data-focused business strategy. You are responsible for configuring the network. Your company’s mobile and web-facing applications will be deployed on-premises, while all data analysis will take place in GCP. The plan is to process and load 7 years of archived .csv files totaling 900 TB of data, and then continue loading 10 TB of data each day. You currently have an existing 100-MB internet connection.\n\nWhich actions will meet your company’s needs?",
		"choices": [
			{
				"key": "A",
				"text": "Compress and upload both archived files and files uploaded daily using the gsutil ג€\"m option."
			},
			{
				"key": "B",
				"text": "Lease a Transfer Appliance, upload archived files to it, and send it to Google to transfer archived data to Cloud Storage. Establish a connection with Google using a Dedicated Interconnect or Direct Peering connection and use it to upload files daily."
			},
			{
				"key": "C",
				"text": "Lease a Transfer Appliance, upload archived files to it, and send it to Google to transfer archived data to Cloud Storage. Establish one Cloud VPN Tunnel to VPC networks over the public internet, and compress and upload files daily using the gsutil ג€\"m option."
			},
			{
				"key": "D",
				"text": "Lease a Transfer Appliance, upload archived files to it, and send it to Google to transfer archived data to Cloud Storage. Establish a Cloud VPN Tunnel to VPC networks over the public internet, and compress and upload files daily."
			}
		],
		"correct": "B",
		"explanation": "Transfer Appliance is designed to securely ship high-capacity data to Google for upload to Cloud Storage, making it suitable for a 900 TB historical backlog. A 100 Mbps internet connection cannot sustain a 10 TB daily transfer; an enterprise-grade Dedicated Interconnect or Direct Peering connection provides the substantially higher network capacity required for ongoing uploads. A Cloud VPN tunnel over the public internet does not remove the underlying internet-bandwidth limitation.",
		"learnMore": [{
			"title": "Transfer Appliance overview",
			"url": "https://docs.cloud.google.com/transfer-appliance/docs/4.0/overview"
		}, {
			"title": "Cloud Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview"
		}]
	},
	{
		"id": 89,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/89-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your development team has built a mobile game app. You want to test the new app on Android and iOS devices across a variety of configurations. You need testing to be efficient and cost-effective. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Upload your mobile app to the Firebase Test Lab, and test the mobile app on Android and iOS devices."
			},
			{
				"key": "B",
				"text": "Create Android and iOS VMs on Google Cloud, install the mobile app on the VMs, and test the mobile app."
			},
			{
				"key": "C",
				"text": "Create Android and iOS containers on Google Kubernetes Engine (GKE), install the mobile app on the containers, and test the mobile app."
			},
			{
				"key": "D",
				"text": "Upload your mobile app with different configurations to Firebase Hosting and test each configuration."
			}
		],
		"correct": "A",
		"explanation": "Firebase Test Lab provides managed cloud testing for Android and iOS apps across a range of devices and configurations, including device models, OS versions, locales, and orientations. This makes it the appropriate scalable, cost-effective mobile testing service.",
		"learnMore": [{
			"title": "Firebase Test Lab documentation",
			"url": "https://firebase.google.com/docs/test-lab"
		}, {
			"title": "Get started with Firebase Test Lab for iOS",
			"url": "https://firebase.google.com/docs/test-lab/ios/get-started?hl=en"
		}]
	},
	{
		"id": 90,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/90-designing-for-security-and-compliance",
		"stem": "Your company stores sensitive data in Cloud Storage buckets. Data analysts have Identity and Access Management (IAM) permissions to read those buckets. You need to prevent data analysts from retrieving bucket data when they are outside the office network. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a VPC Service Controls perimeter that includes the projects with the buckets. 2. Create an access level with the CIDR of the office network."
			},
			{
				"key": "B",
				"text": "Create a firewall rule for all instances in the Virtual Private Cloud (VPC) network for source range. 2. Use the Classless Inter-domain Routing (CIDR) of the office network."
			},
			{
				"key": "C",
				"text": "Create a Cloud Run function to remove IAM permissions from the buckets, and another Cloud Run function to add IAM permissions to the buckets. 2. Schedule the Cloud Run functions with Cloud Scheduler to add permissions at the start of business and remove permissions at the end of business."
			},
			{
				"key": "D",
				"text": "Create a Cloud VPN to the office network. 2. Configure Private Google Access for on-premises hosts."
			}
		],
		"correct": "A",
		"explanation": "VPC Service Controls provides a context-based security perimeter for Cloud Storage that is independent of IAM. Applying an access level based on the office network’s public CIDR range to the perimeter allows authorized requests from that network while denying otherwise authorized requests originating outside it.",
		"learnMore": [{
			"title": "Allow access to protected resources from outside a perimeter",
			"url": "https://cloud.google.com/vpc-service-controls/docs/use-access-levels"
		}, {
			"title": "Design access levels",
			"url": "https://cloud.google.com/vpc-service-controls/docs/access-level-design"
		}]
	},
	{
		"id": 91,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/91-designing-and-planning-a-cloud-solution-architecture",
		"stem": "TerramEarth has outfitted all connected trucks with servers and sensors that collect telemetry data. Next year, they intend to use the data to train machine-learning models. They want to store this data in the cloud while lowering costs.\n\nWhat should they do?",
		"choices": [
			{
				"key": "A",
				"text": "Have the vehicle's computer compress the data in hourly snapshots, and store it in a Google Cloud Storage (GCS) Nearline bucket"
			},
			{
				"key": "B",
				"text": "Push the telemetry data in real-time to a streaming dataflow job that compresses the data, and store it in Google BigQuery"
			},
			{
				"key": "C",
				"text": "Push the telemetry data in real-time to a streaming dataflow job that compresses the data, and store it in Cloud Bigtable"
			},
			{
				"key": "D",
				"text": "Have the vehicle's computer compress the data in hourly snapshots, and store it in a GCS Coldline bucket"
			}
		],
		"correct": "D",
		"explanation": "Cloud Storage Coldline is a very-low-cost, durable storage class for infrequently accessed data and is intended for data read or modified no more than once per quarter. Retaining compressed telemetry snapshots for model training the following year satisfies its 90-day minimum storage duration and minimizes at-rest storage cost compared with Nearline. Google Cloud Storage classes",
		"learnMore": [{
			"title": "Cloud Storage storage classes",
			"url": "https://cloud.google.com/storage/docs/storage-classes"
		}]
	},
	{
		"id": 92,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/92-designing-for-security-and-compliance",
		"stem": "Your company operates nationwide and intends to use GCP for several batch workloads, including some that are not time-critical. You must also use HIPAA-certified GCP services and manage service costs.\n\nHow should you design the solution to follow Google best practices?",
		"choices": [
			{
				"key": "A",
				"text": "Provision Spot VMs to reduce cost. Discontinue use of all GCP services and APIs that are not HIPAA-compliant."
			},
			{
				"key": "B",
				"text": "Provision Spot VMs to reduce cost. Disable and then discontinue use of all GCP services and APIs that are not HIPAA-compliant."
			},
			{
				"key": "C",
				"text": "Provision standard VMs in the same region to reduce cost. Discontinue use of all GCP services and APIs that are not HIPAA-compliant."
			},
			{
				"key": "D",
				"text": "Provision standard VMs to the same region to reduce cost. Disable and then discontinue use of all GCP services and APIs that are not HIPAA-compliant."
			}
		],
		"correct": "B",
		"explanation": "Spot VMs provide substantially lower-cost compute and are appropriate for fault-tolerant, interruptible batch workloads. For HIPAA workloads involving PHI, Google Cloud instructs customers to disable or otherwise ensure they do not use products that are not explicitly covered by the Business Associate Agreement; disabling and discontinuing such services meets that control.",
		"learnMore": [{
			"title": "HIPAA Compliance on Google Cloud",
			"url": "https://cloud.google.com/security/compliance/hipaa"
		}, {
			"title": "Preemptible VM instances",
			"url": "https://docs.cloud.google.com/compute/docs/instances/preemptible?hl=en"
		}]
	},
	{
		"id": 93,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/93-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "A production database virtual machine on Google Compute Engine uses an ext4-formatted persistent disk for its data files. The database is about to exhaust its available storage.\n\nHow can you resolve this issue with the least downtime?",
		"choices": [
			{
				"key": "A",
				"text": "In the Cloud Platform Console, increase the size of the persistent disk and use the resize2fs command in Linux."
			},
			{
				"key": "B",
				"text": "Shut down the virtual machine, use the Cloud Platform Console to increase the persistent disk size, then restart the virtual machine"
			},
			{
				"key": "C",
				"text": "In the Cloud Platform Console, increase the size of the persistent disk and verify the new space is ready to use with the fdisk command in Linux"
			},
			{
				"key": "D",
				"text": "In the Cloud Platform Console, create a new persistent disk attached to the virtual machine, format and mount it, and configure the database service to move the files to the new disk"
			},
			{
				"key": "E",
				"text": "In the Cloud Platform Console, create a snapshot of the persistent disk restore the snapshot to a new larger disk, unmount the old disk, mount the new disk and restart the database service"
			}
		],
		"correct": "A",
		"explanation": "A Google Compute Engine Persistent Disk can be increased while it remains attached to a running VM. An ext4 data filesystem must then be extended with resize2fs to make the added capacity usable, avoiding the downtime of shutting down the VM or migrating data to another disk.",
		"learnMore": [{
			"title": "Change the size of a Persistent Disk",
			"url": "https://docs.cloud.google.com/compute/docs/disks/resize-persistent-disk"
		}]
	},
	{
		"id": 94,
		"status": "Retired",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/94-managing-implementation",
		"stem": "For this question, use the Dress4Win case study. Given the stated business requirements, how would you automate deployment of the web and transactional data layers?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy Nginx and Tomcat using Cloud Deployment Manager to Compute Engine. Deploy a Cloud SQL server to replace MySQL. Deploy Jenkins using Cloud Deployment Manager."
			},
			{
				"key": "B",
				"text": "Deploy Nginx and Tomcat using Cloud Launcher. Deploy a MySQL server using Cloud Launcher. Deploy Jenkins to Compute Engine using Cloud Deployment Manager scripts."
			},
			{
				"key": "C",
				"text": "Migrate Nginx and Tomcat to App Engine. Deploy a Cloud Datastore server to replace the MySQL server in a high-availability configuration. Deploy Jenkins to Compute Engine using Cloud Launcher."
			},
			{
				"key": "D",
				"text": "Migrate Nginx and Tomcat to App Engine. Deploy a MySQL server using Cloud Launcher. Deploy Jenkins to Compute Engine using Cloud Launcher."
			}
		],
		"correct": "A",
		"explanation": "Cloud Deployment Manager provides repeatable, version-controlled infrastructure-as-code, matching Dress4Win's stated need to automate provisioning; deploying Nginx and Tomcat on Compute Engine and replacing the on-premises MySQL server with the fully managed Cloud SQL service directly satisfies the transactional-data-layer migration. Cloud Datastore is a NoSQL service and cannot be a drop-in MySQL replacement, and Cloud Launcher does not provide the automation/deployment-as-code capability the requirements call for.",
		"learnMore": [{
			"title": "Cloud Deployment Manager overview",
			"url": "https://cloud.google.com/deployment-manager/docs"
		}]
	},
	{
		"id": 95,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/95-ensuring-solution-and-operations-excellence",
		"stem": "An application is deployed on Google Kubernetes Engine (GKE) clusters. Under your company’s SRE practices, you must receive an alert when request latency exceeds a specified threshold for a defined period. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Install Cloud Service Mesh on your cluster. Use the Google Cloud Console to define a Service Level Objective (SLO), and create an alerting policy based on this SLO."
			},
			{
				"key": "B",
				"text": "Enable the Cloud Trace API on your project, and use Cloud Monitoring Alerts to send an alert based on the Cloud Trace metrics."
			},
			{
				"key": "C",
				"text": "Use Cloud Profiler to follow up the request latency. Create a custom metric in Cloud Monitoring based on the results of Cloud Profiler, and create an Alerting policy in case this metric exceeds the threshold."
			},
			{
				"key": "D",
				"text": "Configure Config Sync on your cluster, and create a yaml file that defines the SLO and alerting policy you want to deploy in your cluster."
			}
		],
		"correct": "A",
		"explanation": "Cloud Service Mesh (formerly Anthos Service Mesh) supports latency service-level objectives based on service telemetry. A latency SLO defines the latency threshold and compliance period, and Cloud Monitoring can create an alerting policy from that SLO so alerts reflect the service’s SRE objective.",
		"learnMore": [{
			"title": "Creating SLOs — Cloud Service Mesh",
			"url": "https://docs.cloud.google.com/service-mesh/docs/observability/create-slo"
		}, {
			"title": "Creating an alerting policy for an SLO — Cloud Service Mesh",
			"url": "https://docs.cloud.google.com/service-mesh/docs/observability/alert-policy-slo"
		}]
	},
	{
		"id": 96,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/96-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company runs an application across multiple Compute Engine instances. You must ensure that the application can communicate with an on-premises service over internal IPs with high throughput and minimal latency. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use OpenVPN to configure a VPN tunnel between the on-premises environment and Google Cloud."
			},
			{
				"key": "B",
				"text": "Configure a direct peering connection between the on-premises environment and Google Cloud."
			},
			{
				"key": "C",
				"text": "Use Cloud VPN to configure a VPN tunnel between the on-premises environment and Google Cloud."
			},
			{
				"key": "D",
				"text": "Configure a Cloud Dedicated Interconnect connection between the on-premises environment and Google Cloud."
			}
		],
		"correct": "D",
		"explanation": "Cloud Dedicated Interconnect supplies a direct physical connection between the on-premises network and Google’s network, avoiding the public internet and providing scalable, high-capacity, low-latency connectivity to VPC resources through VLAN attachments and Cloud Router.",
		"learnMore": [{
			"title": "Dedicated Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/dedicated-overview"
		}, {
			"title": "Cloud Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview?hl=en"
		}]
	},
	{
		"id": 97,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/97-ensuring-solution-and-operations-excellence",
		"stem": "A Compute Engine managed instance group has an outage: every instance restarts after 5 seconds. A health check is configured, but autoscaling is disabled. Your Linux-expert colleague has offered to investigate the problem. You need to ensure that he can access the VMs. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Grant your colleague the IAM role of project Viewer"
			},
			{
				"key": "B",
				"text": "Perform a rolling restart on the instance group"
			},
			{
				"key": "C",
				"text": "Disable the health check for the instance group. Add his SSH key to the project-wide SSH Keys"
			},
			{
				"key": "D",
				"text": "Disable autoscaling for the instance group. Add his SSH key to the project-wide SSH Keys"
			}
		],
		"correct": "C",
		"explanation": "A managed instance group uses an application health check for autohealing; an unhealthy VM can be repaired by recreating it. Removing or disabling that health-check autohealing prevents the rapid replacement cycle so the VM can be investigated. For VMs using metadata-based SSH access, a public key in project metadata permits SSH access to all project VMs unless project-wide SSH keys are blocked.",
		"learnMore": [{
			"title": "Set up an application-based health check and autohealing",
			"url": "https://docs.cloud.google.com/compute/docs/instance-groups/autohealing-instances-in-migs?hl=en"
		}, {
			"title": "Add SSH keys to VMs",
			"url": "https://docs.cloud.google.com/compute/docs/connect/add-ssh-keys?hl=en"
		}]
	},
	{
		"id": 98,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/98-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company has a Google Workspace account and a Google Cloud Organization. Some company developers have created Google Cloud projects outside the Google Cloud Organization.\n\nYou want to design an Organization structure that lets developers create projects while preventing them from modifying production projects. You want to manage policies centrally for all projects and apply more restrictive policies to production projects.\n\nYou want to minimize disruption to users and developers as business needs change in the future. You want to follow Google-recommended practices. How should you design the Organization structure?",
		"choices": [
			{
				"key": "A",
				"text": "Create a second Google Workspace account and Organization. 2. Grant all developers the Project Creator IAM role on the new Organization. 3. Move the developer projects into the new Organization. 4. Set the policies for all projects on both Organizations. 5. Additionally, set the production policies on the original Organization."
			},
			{
				"key": "B",
				"text": "Create a folder under the Organization resource named ג€Production.ג€ 2. Grant all developers the Project Creator IAM role on the new Organization. 3. Move the developer projects into the new Organization. 4. Set the policies for all projects on the Organization. 5. Additionally, set the production policies on the ג€Productionג€ folder."
			},
			{
				"key": "C",
				"text": "Create folders under the Organization resource named ג€Developmentג€ and ג€Production.ג€ 2. Grant all developers the Project Creator IAM role on the ג€Developmentג€ folder. 3. Move the developer projects into the ג€Developmentג€ folder. 4. Set the policies for all projects on the Organization. 5. Additionally, set the production policies on the ג€Productionג€ folder."
			},
			{
				"key": "D",
				"text": "Designate the Organization for production projects only. 2. Ensure that developers do not have the Project Creator IAM role on the Organization. 3. Create development projects outside of the Organization using the developer Google Workspace accounts. 4. Set the policies for all projects on the Organization. 5. Additionally, set the production policies on the individual production projects."
			}
		],
		"correct": "C",
		"explanation": "Folders provide hierarchy levels for grouping projects and applying IAM and Organization Policy controls. Granting Project Creator on the Development folder allows developers to create projects in that folder without granting project-creation access in Production. Policies attached to the Organization apply to descendant projects, while policies attached to the Production folder can impose stricter controls on its projects. Moving developer projects into the Development folder places them under centralized governance.",
		"learnMore": [{
			"title": "About resource hierarchy",
			"url": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
		}, {
			"title": "Manage projects within folders",
			"url": "https://cloud.google.com/resource-manager/docs/manage-projects-within-folder"
		}]
	},
	{
		"id": 99,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/99-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You must design a solution for global load balancing based on the requested URL path. You must ensure operational reliability and end-to-end in-transit encryption in accordance with Google best practices.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a cross-region load balancer with URL Maps."
			},
			{
				"key": "B",
				"text": "Create an HTTPS Application Load Balancer with URL Maps."
			},
			{
				"key": "C",
				"text": "Create appropriate instance groups and instances. Configure a proxy Network Load Balancer with SSL offload."
			},
			{
				"key": "D",
				"text": "Create a global forwarding rule. Configure a proxy Network Load Balancer with SSL offload."
			}
		],
		"correct": "B",
		"explanation": "An HTTPS Application Load Balancer provides global load balancing, terminates HTTPS using TLS certificates, and uses a URL map to route HTTP(S) requests to different backends according to URL paths. A proxy Network Load Balancer with SSL offload operates at Layer 4 and cannot make URL-path routing decisions.",
		"learnMore": [{
			"title": "External Application Load Balancer overview",
			"url": "https://docs.cloud.google.com/load-balancing/docs/https"
		}, {
			"title": "URL maps overview",
			"url": "https://docs.cloud.google.com/load-balancing/docs/url-map-concepts"
		}]
	},
	{
		"id": 100,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/100-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company plans to perform a lift-and-shift migration of its Linux RHEL 6.5+ virtual machines. The virtual machines run in an on-premises VMware environment. You want to migrate them to Compute Engine by following Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Define a migration plan based on the list of the applications and their dependencies. 2. Migrate all virtual machines into Compute Engine individually with Migrate to Virtual Machines."
			},
			{
				"key": "B",
				"text": "Perform an assessment of virtual machines running in the current VMware environment. 2. Create images of all disks. Import disks on Compute Engine. 3. Create standard virtual machines where the boot disks are the ones you have imported."
			},
			{
				"key": "C",
				"text": "Perform an assessment of virtual machines running in the current VMware environment. 2. Define a migration plan, prepare a Migrate to Virtual Machines migration RunBook, and execute the migration."
			},
			{
				"key": "D",
				"text": "Perform an assessment of virtual machines running in the current VMware environment. 2. Install a third-party agent on all selected virtual machines. 3. Migrate all virtual machines into Compute Engine."
			}
		],
		"correct": "C",
		"explanation": "Google’s VM migration lifecycle calls for assessing the source environment and workloads, planning the migration, and deploying the VMs to Compute Engine with Migrate to Virtual Machines. This service is designed for lift-and-shift migration of VMware vSphere VMs and supports replication, testing, and final cutover; a migration runbook helps execute that planned migration consistently.",
		"learnMore": [{
			"title": "Migration journey with Migrate to Virtual Machines",
			"url": "https://docs.cloud.google.com/migrate/virtual-machines/docs/5.0/discover/migrating-vms-migrate-for-compute-engine-getting-started"
		}, {
			"title": "VM migration process",
			"url": "https://docs.cloud.google.com/migrate/virtual-machines/docs/5.0/discover/lifecycle"
		}]
	},
	{
		"id": 101,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/101-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company has chosen to create a backup replica of its on-premises user-authentication PostgreSQL database on Google Cloud Platform. The database is 4 TB, and substantial updates occur frequently. Replication requires communication over private address space.\n\nWhich networking approach should you use?",
		"choices": [
			{
				"key": "A",
				"text": "Google Cloud Dedicated Interconnect"
			},
			{
				"key": "B",
				"text": "Google Cloud VPN connected to the data center network"
			},
			{
				"key": "C",
				"text": "A NAT and TLS translation gateway installed on-premises"
			},
			{
				"key": "D",
				"text": "A Google Compute Engine instance with a VPN server installed connected to the data center network"
			}
		],
		"correct": "A",
		"explanation": "Google Cloud Dedicated Interconnect provides direct private connectivity between an on-premises network and Google’s network and is designed to transfer large data volumes. Its high-capacity links are suitable for continuous replication of a 4 TB database with frequent large updates, whereas Cloud VPN tunnels have substantially lower per-tunnel bandwidth.",
		"learnMore": [{
			"title": "Dedicated Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/dedicated-overview"
		}, {
			"title": "Cloud VPN overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
		}]
	},
	{
		"id": 102,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/102-ensuring-solution-and-operations-excellence",
		"stem": "Your company has a Google Cloud project that uses BigQuery for data warehousing with pay-per-use pricing. You need to monitor queries in real time to identify the most expensive queries and the users who spend the most. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "In the BigQuery dataset that contains all the tables to be queried, add a label for each user that can launch a query. 2. Open the Billing page of the project. 3. Select Reports. 4. Select BigQuery as the product and filter by the user you want to check."
			},
			{
				"key": "B",
				"text": "Create a Cloud Logging sink to export BigQuery data access logs to BigQuery. 2. Perform a BigQuery query on the generated table to extract the information you need."
			},
			{
				"key": "C",
				"text": "Create a Cloud Logging sink to export BigQuery data access logs to Cloud Storage. 2. Develop a Dataflow pipeline to compute the cost of queries split by users."
			},
			{
				"key": "D",
				"text": "Activate billing export into BigQuery. 2. Perform a BigQuery query on the billing table to extract the information you need."
			}
		],
		"correct": "B",
		"explanation": "BigQuery audit logs record user activity, including jobs and queries. Exporting the relevant BigQuery Data Access logs to a BigQuery dataset through a Cloud Logging sink makes the log data available for SQL analysis by submitting user and billed query volume. Cloud Billing exports are intended for billing analysis and have variable reporting and export latency, so they do not provide the required real-time, per-user query monitoring.",
		"learnMore": [{
			"title": "Introduction to audit logs in BigQuery",
			"url": "https://cloud.google.com/bigquery/docs/introduction-audit-workloads"
		}, {
			"title": "Route logs to supported destinations",
			"url": "https://cloud.google.com/logging/docs/export/configure_export_v2"
		}]
	},
	{
		"id": 103,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/103-ensuring-solution-and-operations-excellence",
		"stem": "For this question, refer to the KnightMotives Automotive case study. KnightMotives manages supplier data and pricing in a central MySQL database at headquarters (HQ). Only HQ personnel are permitted to modify the data. Each local plant maintains a copy of the data in its own MySQL database, often with a different database schema or version. Every night, a batch job exports any product or price changes from the central HQ database in XML format and stores the updated data on a central FTP server. Each local plant must download this XML file and update its local system with the new information. Data retained by some plants has become inconsistent with the source data because of XML parsing issues. HQ wants to easily confirm that every change is applied correctly at each plant.",
		"choices": [
			{
				"key": "A",
				"text": "Create a Pub/Sub topic per supplier, and have HQ publish all changes related to the respective supplier in JSON format on that topic. Allow all plants to create Pub/Sub Pull subscription to receive messages for their suppliers and update their databases."
			},
			{
				"key": "B",
				"text": "Create a Pub/Sub topic per supplier, and have HQ publish all changes related to the respective supplier in JSON format on that topic. Allow all plants to create Pub/Sub Push subscription to receive messages for their suppliers and update their databases."
			},
			{
				"key": "C",
				"text": "Migrate the self-hosted MySQL database at HQ to Cloud SQL. Standardize the database schema across all plants, and configure the local databases as external read replicas in Cloud SQL."
			},
			{
				"key": "D",
				"text": "Migrate the self-hosted MySQL database at HQ to Cloud SQL. Configure Database Migration Service between Cloud SQL and the on-premises databases. When creating the migration job. choose continuous migration instead of one-time migration."
			}
		],
		"correct": "C",
		"explanation": "A Cloud SQL for MySQL primary can replicate to one or more external MySQL replicas. Standardizing the plant schemas and configuring their local databases as external read replicas replaces error-prone XML file processing with MySQL replication. Replication status, including whether a replica is caught up, can be checked with MySQL replication status, enabling HQ to verify that plant copies have applied the source changes correctly. Google Cloud: Configure external replicas",
		"learnMore": [{
			"title": "Configure external replicas | Cloud SQL for MySQL",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/replication/configure-external-replica?hl=en"
		}, {
			"title": "Types of migration | Database Migration Service for MySQL",
			"url": "https://docs.cloud.google.com/database-migration/docs/mysql/migration-types"
		}]
	},
	{
		"id": 104,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/104-ensuring-solution-and-operations-excellence",
		"stem": "Your solution is generating performance bugs in production that were not observed in the staging and test environments. You want to update your testing and deployment procedures to prevent this issue in the future.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy fewer changes to production"
			},
			{
				"key": "B",
				"text": "Deploy smaller changes to production"
			},
			{
				"key": "C",
				"text": "Increase the load on your test and staging environments"
			},
			{
				"key": "D",
				"text": "Deploy changes to a small subset of users before rolling out to production"
			}
		],
		"correct": "C",
		"explanation": "Performance problems that occur only under production traffic are best prevented by testing and staging under higher, production-representative load. This reveals capacity, latency, and scaling defects before deployment.",
		"learnMore": []
	},
	{
		"id": 105,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/105-ensuring-solution-and-operations-excellence",
		"stem": "You manage several hundred Ubuntu and Red Hat Enterprise Linux virtual machines running on Google Compute Engine (GCE). You must periodically patch these VMs' operating systems securely and at scale. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a Cloud Scheduler job to run a Bash script that securely connects to each VM and applies the patches."
			},
			{
				"key": "B",
				"text": "Configure Config Sync, and install the Ops Agent on each VM. Schedule a patch job to apply patches on each VM."
			},
			{
				"key": "C",
				"text": "Schedule a Cloud Build job, and use Cloud Deploy to run a patch job that applies patches on each VM."
			},
			{
				"key": "D",
				"text": "Set up VM Manager, and install the OS Config agent on each VM. Schedule a patch job to apply patches on each VM."
			}
		],
		"correct": "D",
		"explanation": "VM Manager provides centralized, scheduled OS patching for large Compute Engine fleets. Its Patch service schedules patch jobs, and the OS Config agent installed on each target VM applies the operating-system updates.",
		"learnMore": [{
			"title": "About Patch | VM Manager",
			"url": "https://docs.cloud.google.com/compute/vm-manager/docs/patch"
		}, {
			"title": "About VM Manager | Compute Engine",
			"url": "https://docs.cloud.google.com/compute/docs/vm-manager"
		}]
	},
	{
		"id": 106,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/106-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A large enterprise is developing a file-processing pipeline on Google Cloud. The pipeline receives raw files that a fleet of hundreds of Compute Engine virtual machines (VMs) in one region subsequently accesses for parallel processing. These VMs require concurrent, low-latency read and write access to a shared file system. You must implement a storage solution that provides the highest possible throughput to reduce the total processing time. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use a multi-region Cloud Storage bucket to store the files."
			},
			{
				"key": "B",
				"text": "Create a Filestore Enterprise instance in the same region as the VMs. Mount the Filestore file share on each Compute Engine VM."
			},
			{
				"key": "C",
				"text": "Create a Filestore Zonal instance in each zone where the VMs are running. Mount the Filestore file share on each Compute Engine VM."
			},
			{
				"key": "D",
				"text": "Create a Regional Persistent Disk and attach it to all VMs in multi-writer mode."
			}
		],
		"correct": "B",
		"explanation": "A Filestore Enterprise instance is a managed regional NFS file share that Compute Engine VMs can mount concurrently, providing a single shared file system with low-latency access. This meets the requirement for hundreds of VMs across one region, unlike object storage, separate zonal file systems, or multi-writer block storage that requires specialized coordination and is not intended as a directly shared general-purpose file system.",
		"learnMore": [{
			"title": "About instance performance | Filestore",
			"url": "https://docs.cloud.google.com/filestore/docs/performance"
		}, {
			"title": "Persistent Disk | Compute Engine",
			"url": "https://docs.cloud.google.com/compute/docs/disks/persistent-disks?hl=en"
		}]
	},
	{
		"id": 107,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/107-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company has recently acquired another company with infrastructure in Google Cloud. Each company has its own Google Cloud organization. Both companies use a Shared Virtual Private Cloud (VPC) to provide network connectivity for their applications. Some subnets used by the two companies overlap. To integrate both businesses, the applications need private network connectivity. These applications are not on overlapping subnets. You want to provide connectivity with minimal re-engineering. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set up VPC peering and peer each Shared VPC together."
			},
			{
				"key": "B",
				"text": "Migrate the projects from the acquired company into your company's Google Cloud organization. Re-launch the instances in your companies Shared VPC."
			},
			{
				"key": "C",
				"text": "Set up a Cloud VPN gateway in each Shared VPC and peer Cloud VPNs."
			},
			{
				"key": "D",
				"text": "Configure SSH port forwarding on each application to provide connectivity between applications in the different Shared VPCs."
			}
		],
		"correct": "C",
		"explanation": "VPC Network Peering rejects peering configurations when subnet IP ranges overlap. Cloud VPN provides an IPsec connection between VPC networks and can be configured to carry traffic only for the non-overlapping application subnet ranges that require connectivity, avoiding an address-renumbering or instance-redeployment effort.",
		"learnMore": [{
			"title": "VPC Network Peering",
			"url": "https://docs.cloud.google.com/vpc/docs/vpc-peering?hl=en"
		}, {
			"title": "Cloud VPN overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
		}]
	},
	{
		"id": 108,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/108-ensuring-solution-and-operations-excellence",
		"stem": "Your architecture requires centralized collection, within your project, of all administrator activity and VM system logs.\n\nHow should you collect logs from both VMs and services?",
		"choices": [
			{
				"key": "A",
				"text": "All admin and VM system logs are automatically collected by Cloud Logging."
			},
			{
				"key": "B",
				"text": "Cloud Logging automatically collects admin activity logs for most services. The Ops Agent must be installed on each instance to collect system logs."
			},
			{
				"key": "C",
				"text": "Launch a custom syslogd compute instance and configure your GCP project and VMs to forward all logs to it."
			},
			{
				"key": "D",
				"text": "Install the Ops Agent on a single compute instance and let it collect all audit and access logs for your environment."
			}
		],
		"correct": "B",
		"explanation": "Admin Activity audit logs are automatically generated for Google Cloud services that provide audit logging. VM operating-system logs must be sent from each VM by a logging agent; the Ops Agent, which runs on each Compute Engine instance, streams those system logs to Cloud Logging. It replaces the legacy Logging agent, which reached end of support in September 2026.",
		"learnMore": [{
			"title": "Cloud Audit Logs overview",
			"url": "https://docs.cloud.google.com/logging/docs/audit?hl=en"
		}, {
			"title": "Google Cloud Observability agents",
			"url": "https://docs.cloud.google.com/logging/docs/agent"
		}]
	},
	{
		"id": 109,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/109-designing-for-security-and-compliance",
		"stem": "Your company uses Google Cloud. Under the Organization, you have two folders: Finance and Shopping. Development-team members belong to a Google Group, and that development-team group has the Project Owner role assigned at the Organization level. You need to prevent the development team from creating resources in projects within the Finance folder. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Assign the development team group the Project Viewer role on the Finance folder, and assign the development team group the Project Owner role on the Shopping folder."
			},
			{
				"key": "B",
				"text": "Assign the development team group only the Project Viewer role on the Finance folder."
			},
			{
				"key": "C",
				"text": "Assign the development team group the Project Owner role on the Shopping folder, and remove the development team group Project Owner role from the Organization."
			},
			{
				"key": "D",
				"text": "Assign the development team group only the Project Owner role on the Shopping folder."
			}
		],
		"correct": "C",
		"explanation": "Google Cloud IAM allow-policy bindings inherit down the resource hierarchy, and the effective allow policy is the union of inherited and locally assigned roles. A Viewer role on Finance cannot override an Owner role inherited from the Organization. Remove the group’s Organization-level Owner binding and assign Owner only on the Shopping folder, so the role applies to Shopping projects but not Finance projects.",
		"learnMore": [{
			"title": "Using resource hierarchy for access control",
			"url": "https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control"
		}, {
			"title": "Understanding allow policies",
			"url": "https://docs.cloud.google.com/iam/docs/allow-policies"
		}]
	},
	{
		"id": 110,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/110-designing-for-security-and-compliance",
		"stem": "A BigQuery project contains several users. For auditing, you need to determine how many queries each user executed during the past month. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Connect Google Data Studio to BigQuery. Create a dimension for the users and a metric for the amount of queries per user."
			},
			{
				"key": "B",
				"text": "In the BigQuery interface, execute a query on the JOBS table to get the required information."
			},
			{
				"key": "C",
				"text": "Use 'bq show' to list all jobs. Per job, use 'bq ls' to list job information and get the required information."
			},
			{
				"key": "D",
				"text": "Use Cloud Audit Logging to view Cloud Audit Logs, and create a filter on the query operation to get the required information."
			}
		],
		"correct": "B",
		"explanation": "The project-level INFORMATION_SCHEMA.JOBS view contains metadata for all BigQuery jobs in a project, including user_email, creation_time, and job_type. Filtering it to last-month QUERY jobs and grouping by user_email produces the per-user query counts; its job history retention covers the requested period.",
		"learnMore": [{
			"title": "BigQuery INFORMATION_SCHEMA JOBS view",
			"url": "https://docs.cloud.google.com/bigquery/docs/information-schema-jobs"
		}]
	},
	{
		"id": 111,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/111-managing-implementation",
		"stem": "You are migrating an application that uses MySQL from on-premises to Google Cloud. The application will run on Compute Engine and use Cloud SQL. You want to cut over to the Compute Engine deployment with minimal downtime and without customer data loss. You also want to migrate the application with minimal modifications and determine the cutover strategy.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set up Cloud VPN to provide private network connectivity between the Compute Engine application and the on-premises MySQL server. 2. Stop the on-premises application. 3. Create a mysqldump of the on-premises MySQL server. 4. Upload the dump to a Cloud Storage bucket. 5. Import the dump into Cloud SQL. 6. Modify the source code of the application to write queries to both databases and read from its local database. 7. Start the Compute Engine application. 8. Stop the on-premises application."
			},
			{
				"key": "B",
				"text": "Set up Cloud SQL proxy and MySQL proxy. 2. Create a mysqldump of the on-premises MySQL server. 3. Upload the dump to a Cloud Storage bucket. 4. Import the dump into Cloud SQL. 5. Stop the on-premises application. 6. Start the Compute Engine application."
			},
			{
				"key": "C",
				"text": "Set up Cloud VPN to provide private network connectivity between the Compute Engine application and the on-premises MySQL server. 2. Stop the on-premises application. 3. Start the Compute Engine application, configured to read and write to the on-premises MySQL server. 4. Create the replication configuration in Cloud SQL. 5. Configure the source database server to accept connections from the Cloud SQL replica. 6. Finalize the Cloud SQL replica configuration. 7. When replication has been completed, stop the Compute Engine application. 8. Promote the Cloud SQL replica to a standalone instance. 9. Restart the Compute Engine application, configured to read and write to the Cloud SQL standalone instance."
			},
			{
				"key": "D",
				"text": "Stop the on-premises application. 2. Create a mysqldump of the on-premises MySQL server. 3. Upload the dump to a Cloud Storage bucket. 4. Import the dump into Cloud SQL. 5. Start the application on Compute Engine."
			}
		],
		"correct": "C",
		"explanation": "Cloud SQL replication from an external MySQL server is designed to migrate self-managed MySQL data to Google Cloud with minimal downtime. Keeping the Compute Engine application connected to the on-premises database while Cloud SQL replicates preserves normal writes; after replication catches up, stopping the application, promoting the Cloud SQL replica to a standalone primary, and repointing the application provides a short, controlled cutover without data loss.",
		"learnMore": [{
			"title": "About replicating from an external server | Cloud SQL for MySQL",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/replication/external-server"
		}, {
			"title": "Configure Cloud SQL and the external server for replication | Cloud SQL for MySQL",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/replication/configure-replication-from-external?hl=en"
		}]
	},
	{
		"id": 112,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/112-managing-implementation",
		"stem": "You have an App Engine application that requires an update. You want to test the update using production traffic before it replaces the current application version.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy the update using the Instance Group Updater to create a partial rollout, which allows for canary testing."
			},
			{
				"key": "B",
				"text": "Deploy the update as a new version in the App Engine application, and split traffic between the new and current versions."
			},
			{
				"key": "C",
				"text": "Deploy the update in a new VPC, and use Google's global external Application Load Balancer to split traffic between the update and current applications."
			},
			{
				"key": "D",
				"text": "Deploy the update as a new App Engine application, and use Google's global external Application Load Balancer to split traffic between the new and current applications."
			}
		],
		"correct": "B",
		"explanation": "App Engine can run multiple versions of a service and split a specified percentage of traffic among them. Deploying the update as a new version and splitting traffic with the current version enables a controlled production rollout before the new version becomes the primary version.",
		"learnMore": [{
			"title": "Splitting traffic | App Engine standard environment",
			"url": "https://docs.cloud.google.com/appengine/docs/standard/splitting-traffic"
		}]
	},
	{
		"id": 113,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/113-ensuring-solution-and-operations-excellence",
		"stem": "You want to configure your running Google Kubernetes Engine cluster to scale as demand for your application varies.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Add additional nodes to your Kubernetes Engine cluster using the following command: gcloud container clusters resize CLUSTER_Name ג€\" -size 10"
			},
			{
				"key": "B",
				"text": "Add a tag to the instances in the cluster with the following command: gcloud compute instances add-tags INSTANCE - -tags enable- autoscaling max-nodes-10"
			},
			{
				"key": "C",
				"text": "Update the existing Kubernetes Engine cluster with the following command: gcloud alpha container clusters update mycluster - -enable- autoscaling - -min-nodes=1 - -max-nodes=10"
			},
			{
				"key": "D",
				"text": "Create a new Kubernetes Engine cluster with the following command: gcloud alpha container clusters create mycluster - -enable- autoscaling - -min-nodes=1 - -max-nodes=10 and redeploy your application"
			}
		],
		"correct": "C",
		"explanation": "GKE cluster autoscaling automatically adjusts node-pool capacity in response to workload demand within configured minimum and maximum node limits. Enabling autoscaling on the existing cluster with --enable-autoscaling, --min-nodes, and --max-nodes provides this behavior without manually resizing nodes or recreating the cluster.",
		"learnMore": [{
			"title": "Autoscaling a cluster | Google Kubernetes Engine (GKE)",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/cluster-autoscaler"
		}, {
			"title": "gcloud container clusters update | Google Cloud SDK",
			"url": "https://cloud.google.com/sdk/gcloud/reference/container/clusters/update"
		}]
	},
	{
		"id": 114,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/114-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Refer to the KnightMotives Automotive case study. KnightMotives has created a new car configurator application to improve both the dealer and customer experience. The new application will run on Google Kubernetes Engine (GKE). KnightMotives wants to replicate the application's deployment across multiple locations so this critical application remains available on the internet, even during regional outages. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create multiple GKE clusters in different regions. Deploy part of the microservices of the app in different clusters. Configure a multi-cluster Cloud Service Mesh."
			},
			{
				"key": "B",
				"text": "Create multiple GKE clusters in different regions. Deploy the app on every cluster. Configure a multi-cluster Cloud Service Mesh."
			},
			{
				"key": "C",
				"text": "Create a fleet of GKE clusters in different regions Deploy part of the microservices of the app in different clusters Configure a multi-cluster Gateway."
			},
			{
				"key": "D",
				"text": "Create a fleet of GKE clusters in different regions. Deploy the app on every cluster. Configure a multi-cluster Gateway."
			}
		],
		"correct": "D",
		"explanation": "A GKE fleet with the complete application deployed in each regional cluster provides redundant healthy backends if a region fails. Multi-cluster Gateway uses Google Cloud global load-balancing infrastructure to provide one external entry point and route traffic to healthy Pods across the fleet.",
		"learnMore": [{
			"title": "About multi-cluster Gateways",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/multi-cluster-gateways"
		}, {
			"title": "Migrate to multi-cluster networking with GKE",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/migrate-gke-multi-cluster"
		}]
	},
	{
		"id": 115,
		"status": "Retired",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/115-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "Your company is migrating 75 TB of data to Google Cloud. You want to use Cloud Storage while following Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Move your data onto a Transfer Appliance. Use a Transfer Appliance Rehydrator to decrypt the data into Cloud Storage."
			},
			{
				"key": "B",
				"text": "Move your data onto a Transfer Appliance. Use Cloud Dataprep to decrypt the data into Cloud Storage."
			},
			{
				"key": "C",
				"text": "Install gsutil on each server that contains data. Use resumable transfers to upload the data into Cloud Storage."
			},
			{
				"key": "D",
				"text": "Install gsutil on each server containing data. Use streaming transfers to upload the data into Cloud Storage."
			}
		],
		"correct": "A",
		"explanation": "For large on-premises data migrations, Transfer Appliance is a Google-recommended option. The Transfer Appliance Rehydrator restores and decrypts the appliance-captured data into Cloud Storage; Cloud Dataprep is not a Transfer Appliance decryption tool.",
		"learnMore": [{
			"title": "Data transfer options | Google Cloud",
			"url": "https://docs.cloud.google.com/storage-transfer/docs/transfer-options"
		}, {
			"title": "Transfer Appliance release notes | Google Cloud",
			"url": "https://docs.cloud.google.com/transfer-appliance/docs/release-notes"
		}]
	},
	{
		"id": 116,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/116-ensuring-solution-and-operations-excellence",
		"stem": "You operate a Python web application with many dependencies that needs 0.1 CPU cores and 128 MB of memory in production. You want to monitor and maximize machine utilization, while also reliably deploying new versions of the application. Which set of steps should you take?",
		"choices": [
			{
				"key": "A",
				"text": "Perform the following: 1. Create a managed instance group with f1-micro type machines. 2. Use a startup script to clone the repository, check out the production branch, install the dependencies, and start the Python app. 3. Restart the instances to automatically deploy new production releases."
			},
			{
				"key": "B",
				"text": "Perform the following: 1. Create a managed instance group with n1-standard-1 type machines. 2. Build a Compute Engine image from the production branch that contains all of the dependencies and automatically starts the Python app. 3. Rebuild the Compute Engine image, and update the instance template to deploy new production releases."
			},
			{
				"key": "C",
				"text": "Perform the following: 1. Create a Google Kubernetes Engine (GKE) cluster with n1-standard-1 type machines. 2. Build a Docker image from the production branch with all of the dependencies, and tag it with the version number. 3. Create a Kubernetes Deployment with the imagePullPolicy set to 'IfNotPresent' in the staging namespace, and then promote it to the production namespace after testing."
			},
			{
				"key": "D",
				"text": "Perform the following: 1. Create a GKE cluster with n1-standard-4 type machines. 2. Build a Docker image from the master branch with all of the dependencies, and tag it with 'latest'. 3. Create a Kubernetes Deployment in the default namespace with the imagePullPolicy set to 'Always'. Restart the pods to automatically deploy new production releases."
			}
		],
		"correct": "C",
		"explanation": "GKE improves machine utilization by scheduling containerized workloads onto shared cluster nodes rather than dedicating a VM to this very small application. An immutable, version-tagged image packages the application and all dependencies, and the same tested image can be promoted from staging to production. Google recommends building an image once and promoting it through environments so that the tested artifact is the one deployed to production.",
		"learnMore": [{
			"title": "Best practices for continuous integration and delivery to GKE",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/best-practices-continuous-integration-delivery-kubernetes"
		}, {
			"title": "Deploying a stateless Linux application to GKE",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/stateless-apps"
		}]
	},
	{
		"id": 117,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/117-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "For this question, refer to the Altostrat Media case study. Altostrat has fluctuating compute demands for its batch processing jobs. The jobs are not time-critical and can tolerate occasional interruptions. You need to optimize cloud costs while meeting the batch-processing requirements. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure reserved VM instances"
			},
			{
				"key": "B",
				"text": "Deploy spot VM instances."
			},
			{
				"key": "C",
				"text": "Set up standard VM instances."
			},
			{
				"key": "D",
				"text": "Use Cloud Run functions."
			}
		],
		"correct": "B",
		"explanation": "Spot VMs provide substantially discounted Compute Engine capacity and are designed for fault-tolerant batch workloads that can tolerate preemption. Their possible interruption is acceptable for non-time-critical jobs, while their lower price optimizes compute cost.",
		"learnMore": [{
			"title": "Spot VMs — Compute Engine documentation",
			"url": "https://docs.cloud.google.com/compute/docs/instances/spot?hl=en"
		}]
	},
	{
		"id": 118,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/118-ensuring-solution-and-operations-excellence",
		"stem": "Your company plans to upload several important files to Cloud Storage. Once the upload is complete, they want to confirm that the uploaded content is identical to their on-premises copies. You want to minimize the cost and effort required for this verification. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Linux shasum to compute a digest of files you want to upload. 2. Use gsutil -m to upload all the files to Cloud Storage. 3. Use gsutil cp to download the uploaded files. 4. Use Linux shasum to compute a digest of the downloaded files. 5. Compare the hashes."
			},
			{
				"key": "B",
				"text": "Use gsutil -m to upload the files to Cloud Storage. 2. Develop a custom Java application that computes CRC32C hashes. 3. Use gsutil ls -L gs://[YOUR_BUCKET_NAME] to collect CRC32C hashes of the uploaded files. 4. Compare the hashes."
			},
			{
				"key": "C",
				"text": "Use gsutil -m to upload all the files to Cloud Storage. 2. Use gsutil cp to download the uploaded files. 3. Use Linux diff to compare the content of the files."
			},
			{
				"key": "D",
				"text": "Use gsutil -m to upload the files to Cloud Storage. 2. Use gsutil hash -c FILE_NAME to generate CRC32C hashes of all on-premises files. 3. Use gsutil ls -L gs://[YOUR_BUCKET_NAME] to collect CRC32C hashes of the uploaded files. 4. Compare the hashes."
			}
		],
		"correct": "D",
		"explanation": "Cloud Storage maintains a CRC32C checksum for every object. Computing CRC32C hashes for the on-premises files and comparing them with the uploaded objects’ CRC32C metadata verifies data integrity without incurring the time and retrieval cost of downloading the files or developing a custom hashing application.",
		"learnMore": [{
			"title": "Data validation and change detection with checksums",
			"url": "https://cloud.google.com/storage/docs/data-validation"
		}, {
			"title": "Object metadata",
			"url": "https://cloud.google.com/storage/docs/metadata"
		}]
	},
	{
		"id": 119,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/119-designing-for-security-and-compliance",
		"stem": "A recent audit found that a new network was created in your GCP project. A GCE instance in this network has its SSH port exposed to the internet. You want to determine the origin of this network.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Search for Create VM entry in the Cloud Monitoring alerting console"
			},
			{
				"key": "B",
				"text": "Navigate to the Activity page in the Home section. Set category to Data Access and search for Create VM entry"
			},
			{
				"key": "C",
				"text": "In the Logging section of the console, specify GCE Network as the logging section. Search for the Create Insert entry"
			},
			{
				"key": "D",
				"text": "Connect to the GCE instance using project SSH keys. Identify previous logins in system logs, and match these with the project owners list"
			}
		],
		"correct": "C",
		"explanation": "Creating a VPC network generates a Compute Engine Admin Activity audit log for v1.compute.networks.insert. The audit entry records the authenticated principal and operation details, so filtering Cloud Logging for the GCE Network creation/insert event identifies who created the network.",
		"learnMore": [{
			"title": "Virtual Private Cloud audit logging",
			"url": "https://cloud.google.com/vpc/docs/audit-logging"
		}, {
			"title": "Compute Engine audit logging",
			"url": "https://cloud.google.com/compute/docs/logging/audit-logging"
		}]
	},
	{
		"id": 120,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/120-ensuring-solution-and-operations-excellence",
		"stem": "The application reliability team at your company has added a debug feature to its backend service that sends all server events to Google Cloud Storage for later analysis. The event records are at least 50 KB and at most 15 MB, and they are expected to peak at 3,000 events per second. You want to minimize data loss.\n\nWhich process should you implement?",
		"choices": [
			{
				"key": "A",
				"text": "ג€¢ Append metadata to file body ג€¢ Compress individual files ג€¢ Name files with serverName ג€\" Timestamp ג€¢ Create a new bucket if bucket is older than 1 hour and save individual files to the new bucket. Otherwise, save files to existing bucket."
			},
			{
				"key": "B",
				"text": "ג€¢ Batch every 10,000 events with a single manifest file for metadata ג€¢ Compress event files and manifest file into a single archive file ג€¢ Name files using serverName ג€\" EventSequence ג€¢ Create a new bucket if bucket is older than 1 day and save the single archive file to the new bucket. Otherwise, save the single archive file to existing bucket."
			},
			{
				"key": "C",
				"text": "ג€¢ Compress individual files ג€¢ Name files with serverName ג€\" EventSequence ג€¢ Save files to one bucket ג€¢ Set custom metadata headers for each object after saving"
			},
			{
				"key": "D",
				"text": "ג€¢ Append metadata to file body ג€¢ Compress individual files ג€¢ Name files with a random prefix pattern ג€¢ Save files to one bucket"
			}
		],
		"correct": "D",
		"explanation": "Storing each event as a separate compressed object limits the loss from any individual failed upload. Including metadata in the object body ensures it is persisted with the event in the same write operation. Randomized object-name prefixes distribute high-volume writes more evenly; Cloud Storage recommends avoiding sequential names at high request rates because they can constrain performance.",
		"learnMore": [{
			"title": "Cloud Storage request rate and access distribution guidelines",
			"url": "https://cloud.google.com/storage/docs/request-rate"
		}, {
			"title": "Cloud Storage object quotas and limits",
			"url": "https://cloud.google.com/storage/quotas"
		}]
	},
	{
		"id": 121,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/121-managing-implementation",
		"stem": "A financial-services company is retiring one of its on-premises data centers. As part of this effort, it must perform a one-time migration of 500 ТВ of historical transaction archives to a Cloud Storage bucket for long-term retention.\n\nThe data center’s 1 Gbps internet egress is shared with critical business operations. You must complete the secure data transfer within a 60-day window to meet the decommissioning deadline. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Provision a Partner Interconnect connection with a 10 Gbps capacity to accelerate the data transfer, and then use Storage Transfer Service."
			},
			{
				"key": "B",
				"text": "Write a script that uses the gcloud storage cp --parallel command to upload the data in chunks over the public internet during off-peak hours."
			},
			{
				"key": "C",
				"text": "Use Storage Transfer Service to create an agent-based transfer job that moves the data from the on-premises file servers directly to the Cloud Storage bucket."
			},
			{
				"key": "D",
				"text": "Order a Transfer Appliance, copy the data to the appliance using your high-speed local network, and ship it back to Google to upload the data into your Cloud Storage bucket."
			}
		],
		"correct": "D",
		"explanation": "Transfer Appliance is designed for large on-premises transfers when available network bandwidth is limited or cannot safely meet the required deadline. Copying the archives to the appliance over the high-speed local network and shipping it to Google avoids saturating the shared 1 Gbps internet connection; Google then uploads the data to the Cloud Storage bucket. A 500 ТВ online transfer at 1 Gbps would consume nearly the entire 60-day period even at uninterrupted theoretical throughput.",
		"learnMore": [{
			"title": "Data transfer options | Storage Transfer Service",
			"url": "https://cloud.google.com/storage-transfer/docs/transfer-options"
		}, {
			"title": "Migrate to Google Cloud: Transfer your large datasets",
			"url": "https://cloud.google.com/architecture/migration-to-google-cloud-transferring-your-large-datasets"
		}]
	},
	{
		"id": 122,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/122-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "You want your Google Kubernetes Engine cluster to automatically add or remove nodes according to CPU load.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure a HorizontalPodAutoscaler with a target CPU usage. Enable the Cluster Autoscaler from the GCP Console."
			},
			{
				"key": "B",
				"text": "Configure a HorizontalPodAutoscaler with a target CPU usage. Enable autoscaling on the managed instance group for the cluster using the gcloud command."
			},
			{
				"key": "C",
				"text": "Create a deployment and set the maxUnavailable and maxSurge properties. Enable the Cluster Autoscaler using the gcloud command."
			},
			{
				"key": "D",
				"text": "Create a deployment and set the maxUnavailable and maxSurge properties. Enable autoscaling on the cluster managed instance group from the GCP Console."
			}
		],
		"correct": "A",
		"explanation": "A HorizontalPodAutoscaler uses a target CPU utilization to adjust the number of workload Pods. GKE Cluster Autoscaler adjusts node-pool capacity to accommodate Pods that cannot be scheduled and can remove unneeded nodes. Together, they provide workload scaling based on CPU and corresponding automatic node scaling.",
		"learnMore": [{
			"title": "Horizontal Pod autoscaling | Google Kubernetes Engine",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler"
		}, {
			"title": "Autoscaling a cluster | Google Kubernetes Engine",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/cluster-autoscaler"
		}]
	},
	{
		"id": 123,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/123-designing-for-security-and-compliance",
		"stem": "Refer to the EHR Healthcare case study. You are responsible for ensuring that EHR's Google Cloud usage passes an upcoming privacy compliance audit. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Verify EHR's product usage against the list of compliant products on the Google Cloud compliance page."
			},
			{
				"key": "B",
				"text": "Advise EHR to execute a Business Associate Agreement (BAA) with Google Cloud."
			},
			{
				"key": "C",
				"text": "Use Firebase Authentication for EHR's user facing applications."
			},
			{
				"key": "D",
				"text": "Implement Prometheus to detect and prevent security breaches on EHR's web-based applications."
			},
			{
				"key": "E",
				"text": "Use GKE private clusters for all Kubernetes workloads."
			}
		],
		"correct": "AB",
		"explanation": "For HIPAA-regulated workloads that handle protected health information, the customer must execute a Google Cloud Business Associate Agreement (BAA) and ensure that it uses only Google Cloud products covered by that agreement. Verifying product usage against the covered-products list and executing the BAA directly address these compliance requirements.",
		"learnMore": [{
			"title": "HIPAA Compliance on Google Cloud",
			"url": "https://cloud.google.com/security/compliance/hipaa"
		}, {
			"title": "HIPAA - Compliance",
			"url": "https://cloud.google.com/security/compliance/hipaa-compliance?hl=en"
		}]
	},
	{
		"id": 124,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/124-managing-implementation",
		"stem": "You developed a non-critical update for an application running in a managed instance group and created a new instance template containing the update that you want to release. To avoid any possible effect on the application, you do not want to update any running instances. You want all new instances created by the managed instance group to include the new update. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Start a new rolling restart operation."
			},
			{
				"key": "B",
				"text": "Start a new rolling replace operation."
			},
			{
				"key": "C",
				"text": "Start a new rolling update. Select the Proactive update mode."
			},
			{
				"key": "D",
				"text": "Start a new rolling update. Select the Opportunistic update mode."
			}
		],
		"correct": "D",
		"explanation": "An opportunistic update changes the managed instance group’s desired configuration without proactively updating existing instances. The group applies the new instance template when new instances are created, while proactive updates automatically roll the configuration out to existing VMs.",
		"learnMore": [{
			"title": "Automatically apply VM configuration updates in a MIG",
			"url": "https://cloud.google.com/compute/docs/instance-groups/rolling-out-updates-to-managed-instance-groups"
		}]
	},
	{
		"id": 125,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/125-ensuring-solution-and-operations-excellence",
		"stem": "You have a Compute Engine application that you want to autoscale when total memory utilization rises above 80%. You installed the Ops Agent and configured the autoscaling policy as follows:\n\nYou notice that the application does not scale during high load. You want to fix this. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Change the Target type to DELTA_PER_MINUTE."
			},
			{
				"key": "B",
				"text": "Change the Metric identifier to agent.googleapis.com/memory/bytes_used."
			},
			{
				"key": "C",
				"text": "Change the filter to metric.label.state = ‘used’."
			},
			{
				"key": "D",
				"text": "Change the filter to metric.label.state = ‘free’ and the Target utilization to 20."
			}
		],
		"correct": "C",
		"explanation": "agent.googleapis.com/memory/percent_used reports separate time series for memory states such as used, buffered, cached, and slab. A filter joined with AND requires one time series to have every listed state simultaneously, which is impossible; therefore, it selects no usable series for autoscaling. Filtering on metric.label.state = 'used' selects the memory-in-use percentage, and GAUGE correctly compares its recent values with the utilization target of 80.",
		"learnMore": [{
			"title": "Scale based on Monitoring metrics",
			"url": "https://cloud.google.com/compute/docs/autoscaler/scaling-cloud-monitoring-metrics"
		}, {
			"title": "Legacy Monitoring and Logging agent metrics",
			"url": "https://cloud.google.com/monitoring/api/metrics_agent"
		}]
	},
	{
		"id": 126,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/126-designing-for-security-and-compliance",
		"stem": "Mountkirk Games must build a repeatable, configurable method for deploying isolated application environments. Developers and testers may access each other’s environments and resources, but they must not access staging or production resources. The staging environment requires access to certain production services.\n\nWhat should you do to isolate development environments from staging and production?",
		"choices": [
			{
				"key": "A",
				"text": "Create a project for development and test and another for staging and production"
			},
			{
				"key": "B",
				"text": "Create a network for development and test and another for staging and production"
			},
			{
				"key": "C",
				"text": "Create one subnetwork for development and another for staging and production"
			},
			{
				"key": "D",
				"text": "Create one project for development, a second for staging and a third for production"
			}
		],
		"correct": "A",
		"explanation": "In Google Cloud the project is the primary boundary for IAM and resource isolation. Putting development and test in one project lets developers and testers freely access each other's resources, while a separate project for staging and production denies them access to those environments. Because staging and production share a single project, staging can be granted access to the specific production services it needs. A separate network (B) or subnetwork (C) only isolates at the network layer, not at the IAM/resource level, and three separate projects (D) would needlessly complicate the required staging-to-production access.",
		"learnMore": [{
			"title": "PCA Case Study Q5",
			"url": "https://www.examtopics.com/discussions/google/view/9191-exam-professional-cloud-architect-topic-5-question-5/"
		}, {
			"title": "Mountkirk Games case study",
			"url": "https://cloud.google.com/certification/guides/cloud-architect/casestudy-mountkirkgames-rev2"
		}]
	},
	{
		"id": 127,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/127-designing-for-security-and-compliance",
		"stem": "Your company highly values responsiveness and rapidly meeting customer needs. Its primary business objectives are release speed and agility. You want to lower the likelihood that security errors are introduced accidentally.\n\nWhich two actions can you take?",
		"choices": [
			{
				"key": "A",
				"text": "Ensure every code check-in is peer reviewed by a security SME"
			},
			{
				"key": "B",
				"text": "Use source code security analyzers as part of the CI/CD pipeline"
			},
			{
				"key": "C",
				"text": "Ensure you have stubs to unit test all interfaces between components"
			},
			{
				"key": "D",
				"text": "Enable code signing and a trusted binary repository integrated with your CI/CD pipeline"
			},
			{
				"key": "E",
				"text": "Run a vulnerability security scanner as part of your continuous-integration /continuous-delivery (CI/CD) pipeline"
			}
		],
		"correct": "BE",
		"explanation": "Automated source-code security analysis in CI/CD performs static analysis to identify security vulnerabilities and coding errors early, without adding a manual review gate to every check-in. Automated vulnerability security scanning in the pipeline adds continuous security validation, allowing vulnerabilities to be detected and addressed while maintaining rapid, agile releases.",
		"learnMore": [{
			"title": "Enhance source code security with static application security testing",
			"url": "https://docs.aws.amazon.com/wellarchitected/latest/devops-guidance/qa.st.4-enhance-source-code-security-with-static-application-security-testing.html"
		}, {
			"title": "DevOps security considerations overview",
			"url": "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/considerations/security-considerations-overview"
		}]
	},
	{
		"id": 128,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/128-designing-for-security-and-compliance",
		"stem": "For this question, refer to the TerramEarth case study. To comply with European GDPR regulation, TerramEarth must delete data generated by its European customers after 36 months when it includes personal data. In the new architecture, the data will be stored in both Cloud Storage and BigQuery. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a BigQuery table for the European data, and set the table retention period to 36 months. For Cloud Storage, use gsutil to enable lifecycle management using a DELETE action with an Age condition of 36 months."
			},
			{
				"key": "B",
				"text": "Create a BigQuery table for the European data, and set the table retention period to 36 months. For Cloud Storage, use gsutil to create a SetStorageClass to NONE action when with an Age condition of 36 months."
			},
			{
				"key": "C",
				"text": "Create a BigQuery time-partitioned table for the European data, and set the partition expiration period to 36 months. For Cloud Storage, use gsutil to enable lifecycle management using a DELETE action with an Age condition of 36 months."
			},
			{
				"key": "D",
				"text": "Create a BigQuery time-partitioned table for the European data, and set the partition expiration period to 36 months. For Cloud Storage, use gsutil to create a SetStorageClass to NONE action with an Age condition of 36 months."
			}
		],
		"correct": "C",
		"explanation": "A BigQuery time-partitioned table with a partition-expiration period deletes each partition after its retention period, allowing continuously ingested personal data to expire according to its partition time. Cloud Storage Object Lifecycle Management uses a Delete action with an age condition to automatically delete qualifying objects. SetStorageClass only changes an object’s storage class and does not delete it.",
		"learnMore": [{
			"title": "Manage partitioned tables | BigQuery | Google Cloud Documentation",
			"url": "https://cloud.google.com/bigquery/docs/managing-partitioned-tables"
		}, {
			"title": "Object Lifecycle Management | Cloud Storage | Google Cloud Documentation",
			"url": "https://cloud.google.com/storage/docs/lifecycle"
		}]
	},
	{
		"id": 129,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/129-managing-implementation",
		"stem": "You are moving a large on-premises application to Google Cloud. The application comprises several interconnected virtual machines. You want to develop a detailed migration plan that ensures a smooth migration with minimal effort. You need to understand the current environment, identify dependencies, and estimate the total cost of ownership (TCO) in the cloud. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Write a custom script to query the vSphere API for virtual machine information and then import it into BigQuery for analysis."
			},
			{
				"key": "B",
				"text": "Use the Google Cloud Migration Center to perform an automated discovery and assessment of the on-premises environment."
			},
			{
				"key": "C",
				"text": "Use Config Connector to declare the desired state of your Google Cloud resources in Kubernetes-style manifests."
			},
			{
				"key": "D",
				"text": "Use the Google Cloud pricing calculator to input the specifications of your on-premises servers and receive a TCO estimate."
			}
		],
		"correct": "B",
		"explanation": "Google Cloud Migration Center performs automated discovery and assessment of on-premises infrastructure. It provides inventory and dependency insights and can generate TCO reports for migration scenarios, supporting detailed migration planning with minimal manual effort.",
		"learnMore": [{
			"title": "About infrastructure discovery and assessment | Migration Center",
			"url": "https://docs.cloud.google.com/migration-center/docs/discovery-and-assessment-overview"
		}, {
			"title": "Migration Center overview",
			"url": "https://docs.cloud.google.com/migration-center/docs/migration-center-overview"
		}]
	},
	{
		"id": 130,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/130-designing-for-security-and-compliance",
		"stem": "Your company routes all Google Cloud logs to Cloud Logging. The security team wants to monitor these logs. You need to ensure that the security team can respond quickly when an anomaly—such as an unwanted firewall change or a server breach—is detected. You want to follow Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Schedule a cron job with Cloud Scheduler. The scheduled job queries the logs every minute for the relevant events."
			},
			{
				"key": "B",
				"text": "Export logs to BigQuery, and trigger a query in BigQuery to process the log data for the relevant events."
			},
			{
				"key": "C",
				"text": "Export logs to a Pub/Sub topic, and trigger a Cloud Run function with the relevant log events."
			},
			{
				"key": "D",
				"text": "Export logs to a Cloud Storage bucket, and trigger Cloud Run with the relevant log events."
			}
		],
		"correct": "C",
		"explanation": "A Cloud Logging sink can route relevant log entries to a Pub/Sub topic in near real time, and a Cloud Run function can process the resulting events automatically. This event-driven pattern supports rapid response to security anomalies, whereas scheduled polling and Cloud Storage exports introduce delay.",
		"learnMore": [{
			"title": "View logs routed to Pub/Sub",
			"url": "https://docs.cloud.google.com/logging/docs/export/pubsub?hl=en"
		}, {
			"title": "Route log entries",
			"url": "https://docs.cloud.google.com/logging/docs/routing/overview"
		}]
	},
	{
		"id": 131,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/131-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You have been hired by your client to lead the migration of their application infrastructure to GCP. A current issue is that their on-premises high-performance SAN needs frequent, costly upgrades to keep pace with these identified workloads:\n\n20 TB of log archives kept for legal reasons\n\n500 GB of VM boot/data volumes and templates\n\n500 GB of image thumbnails\n\n200 GB of customer session-state data that lets customers restart sessions even after being offline for several days\n\nWhich option best represents your recommendations for a cost-effective storage allocation?",
		"choices": [
			{
				"key": "A",
				"text": "Local SSD for customer session state data. Lifecycle-managed Cloud Storage for log archives, thumbnails, and VM boot/data volumes."
			},
			{
				"key": "B",
				"text": "Memcache backed by Firestore in Datastore mode for the customer session state data. Lifecycle-managed Cloud Storage for log archives, thumbnails, and VM boot/data volumes."
			},
			{
				"key": "C",
				"text": "Memcache backed by Cloud SQL for customer session state data. Assorted local SSD-backed instances for VM boot/data volumes. Cloud Storage for log archives and thumbnails."
			},
			{
				"key": "D",
				"text": "Memcache backed by Persistent Disk SSD storage for customer session state data. Assorted local SSD-backed instances for VM boot/data volumes. Cloud Storage for log archives and thumbnails."
			}
		],
		"correct": "B",
		"explanation": "Customer session state that must survive customers being offline for several days needs durable storage. Memcache can provide low-latency cached access, while Firestore in Datastore mode persists the session data. Local SSD is temporary storage and may lose data when its VM stops, restarts, crashes, or is terminated; it also cannot be used as a boot device. Cloud Storage lifecycle rules can automatically transition or manage objects to reduce the cost of retained archives and other object data.",
		"learnMore": [{
			"title": "About Local SSD disks",
			"url": "https://cloud.google.com/compute/docs/disks/local-ssd"
		}, {
			"title": "Add a Local SSD disk to your compute instance",
			"url": "https://cloud.google.com/compute/docs/disks/add-local-ssd"
		}]
	},
	{
		"id": 132,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/132-designing-for-security-and-compliance",
		"stem": "Your agricultural division is testing fully autonomous vehicles and wants its architecture to provide strong security while the vehicles operate.\n\nWhich two architectures should you consider?",
		"choices": [
			{
				"key": "A",
				"text": "Treat every micro service call between modules on the vehicle as untrusted."
			},
			{
				"key": "B",
				"text": "Require IPv6 for connectivity to ensure a secure address space."
			},
			{
				"key": "C",
				"text": "Use a trusted platform module (TPM) and verify firmware and binaries on boot."
			},
			{
				"key": "D",
				"text": "Use a functional programming language to isolate code execution cycles."
			},
			{
				"key": "E",
				"text": "Use multiple connectivity subsystems for redundancy."
			},
			{
				"key": "F",
				"text": "Enclose the vehicle's drive electronics in a Faraday cage to isolate chips."
			}
		],
		"correct": "AC",
		"explanation": "A zero-trust architecture treats each microservice call between vehicle modules as untrusted and requires authentication and authorization rather than relying on its location inside the vehicle. A TPM supplies a hardware root of trust that can support verification of firmware and boot binaries before they execute, helping prevent compromised software from running.",
		"learnMore": []
	},
	{
		"id": 133,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/133-designing-for-security-and-compliance",
		"stem": "Your company is moving its on-premises data center to the cloud. As part of this migration, you want to incorporate Google Kubernetes Engine (GKE) for workload orchestration. Parts of the architecture must also be PCI DSS compliant. Which of the following is most accurate?",
		"choices": [
			{
				"key": "A",
				"text": "App Engine is the only compute platform on GCP that is certified for PCI DSS hosting."
			},
			{
				"key": "B",
				"text": "GKE cannot be used under PCI DSS because it is considered shared hosting."
			},
			{
				"key": "C",
				"text": "GKE and GCP provide the tools you need to build a PCI DSS-compliant environment."
			},
			{
				"key": "D",
				"text": "All Google Cloud services are usable because Google Cloud Platform is certified PCI-compliant."
			}
		],
		"correct": "C",
		"explanation": "GKE and Google Cloud provide PCI DSS–compliant infrastructure and guidance for building a compliant environment. PCI compliance follows a shared-responsibility model: Google secures the underlying services, while the customer must implement and operate the required application, access, network, and other security controls.",
		"learnMore": [{
			"title": "PCI DSS compliance on GKE",
			"url": "https://docs.cloud.google.com/architecture/pci-dss-and-gke-guide"
		}, {
			"title": "PCI DSS compliance on Google Cloud",
			"url": "https://cloud.google.com/security/compliance/pci-dss"
		}]
	},
	{
		"id": 134,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/134-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "You need to build an online analytical processing (OLAP) marketing analytics and reporting tool. It requires a relational database capable of operating on hundreds of terabytes of data. Which Google-recommended tool should be used for these applications?",
		"choices": [
			{
				"key": "A",
				"text": "Cloud Spanner, because it is globally distributed"
			},
			{
				"key": "B",
				"text": "Cloud SQL, because it is a fully managed relational database"
			},
			{
				"key": "C",
				"text": "Cloud Firestore, because it offers real-time synchronization across devices"
			},
			{
				"key": "D",
				"text": "BigQuery, because it is designed for large-scale processing of tabular data"
			}
		],
		"correct": "D",
		"explanation": "BigQuery is a fully managed analytics data warehouse optimized for large-scale analytical queries. Its columnar storage and distributed query engine support querying terabytes in seconds and petabytes in minutes, making it suitable for OLAP reporting and marketing analytics workloads.",
		"learnMore": [{
			"title": "BigQuery overview",
			"url": "https://docs.cloud.google.com/bigquery/docs/introduction?hl=en"
		}, {
			"title": "Overview of BigQuery analytics",
			"url": "https://docs.cloud.google.com/bigquery/docs/query-overview?hl=en"
		}]
	},
	{
		"id": 135,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/135-designing-for-security-and-compliance",
		"stem": "You work in a highly secured environment in which Compute Engine VMs cannot have public Internet access. You do not yet have a VPN connection for accessing an on-premises file server. You need to install specific software on a Compute Engine instance. How should you install the software?",
		"choices": [
			{
				"key": "A",
				"text": "Upload the required installation files to Cloud Storage. Configure the VM on a subnet with a Private Google Access subnet. Assign only an internal IP address to the VM. Download the installation files to the VM using gsutil."
			},
			{
				"key": "B",
				"text": "Upload the required installation files to Cloud Storage and use firewall rules to block all traffic except the IP address range for Cloud Storage. Download the files to the VM using gsutil."
			},
			{
				"key": "C",
				"text": "Upload the required installation files to Cloud Source Repositories. Configure the VM on a subnet with a Private Google Access subnet. Assign only an internal IP address to the VM. Download the installation files to the VM using gcloud."
			},
			{
				"key": "D",
				"text": "Upload the required installation files to Cloud Source Repositories and use firewall rules to block all traffic except the IP address range for Cloud Source Repositories. Download the files to the VM using gsutil."
			}
		],
		"correct": "A",
		"explanation": "Private Google Access enables Compute Engine VMs that have only internal IP addresses to reach Google APIs and services, including Cloud Storage, when it is enabled on the VM’s subnet. Uploading the installation files to Cloud Storage and downloading them with gsutil therefore supplies the software without granting the VM public Internet access.",
		"learnMore": [{
			"title": "Configure Private Google Access",
			"url": "https://cloud.google.com/vpc/docs/configure-private-google-access"
		}, {
			"title": "Private Google Access",
			"url": "https://cloud.google.com/vpc/docs/private-google-access"
		}]
	},
	{
		"id": 136,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/136-ensuring-solution-and-operations-excellence",
		"stem": "You are managing an application deployed on Cloud Run and need to define a strategy to deploy new versions of the application. You want to assess the new code using a subset of production traffic to determine whether to continue with the rollout. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy a new revision to Cloud Run with the new version. Configure traffic percentage between revisions."
			},
			{
				"key": "B",
				"text": "Deploy a new service to Cloud Run with the new version. Add a Cloud Load Balancing instance in front of both services."
			},
			{
				"key": "C",
				"text": "In the Google Cloud Console page for Cloud Run, set up continuous deployment using Cloud Build for the development branch. As part of the Cloud Build trigger, configure the substitution variable TRAFFIC_PERCENTAGE with the percentage of traffic you want directed to a new version."
			},
			{
				"key": "D",
				"text": "In the Google Cloud Console, configure Cloud Service Mesh with a new Service that points to the new version of the application on Cloud Run. Configure Cloud Service Mesh to send a small percentage of traffic to the new version of the application."
			}
		],
		"correct": "A",
		"explanation": "Cloud Run can split incoming traffic across revisions of the same service by percentage. Deploying the updated code as a new revision and directing only part of production traffic to it implements a canary rollout while the existing revision continues serving the remaining traffic.",
		"learnMore": [{
			"title": "Rollbacks, gradual rollouts, and traffic migration",
			"url": "https://cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration"
		}, {
			"title": "Manage revisions",
			"url": "https://docs.cloud.google.com/run/docs/managing/revisions"
		}]
	},
	{
		"id": 137,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/137-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company has just completed a rapid lift-and-shift migration to Google Compute Engine for its compute requirements. You have another 9 months to design and deploy a more cloud-native solution. In particular, you want a no-ops, auto-scaling system.\n\nWhich two compute products should you select?",
		"choices": [
			{
				"key": "A",
				"text": "Compute Engine with containers"
			},
			{
				"key": "B",
				"text": "Google Kubernetes Engine with containers"
			},
			{
				"key": "C",
				"text": "Google App Engine Standard Environment"
			},
			{
				"key": "D",
				"text": "Compute Engine with custom instance types"
			},
			{
				"key": "E",
				"text": "Compute Engine with managed instance groups"
			}
		],
		"correct": "BC",
		"explanation": "Google Kubernetes Engine provides managed Kubernetes for containerized workloads and can automatically scale workloads and cluster capacity. App Engine Standard Environment is a fully managed application platform that automatically creates and removes instances in response to traffic. Compute Engine-based choices still require virtual-machine and infrastructure management, even where managed instance groups can scale.",
		"learnMore": [{
			"title": "Autoscaling a cluster | Google Kubernetes Engine",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/cluster-autoscaler?hl=en"
		}, {
			"title": "How instances are managed | App Engine standard environment",
			"url": "https://docs.cloud.google.com/appengine/docs/standard/how-instances-are-managed?hl=en"
		}]
	},
	{
		"id": 138,
		"status": "Retired",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/138-managing-implementation",
		"stem": "The TerramEarth development team needs to create an API that satisfies the company’s business requirements. You want the team to concentrate its development effort on business value rather than on building a custom framework.\n\nWhich method should they use?",
		"choices": [
			{
				"key": "A",
				"text": "Use Google App Engine with Google Cloud Endpoints. Focus on an API for dealers and partners"
			},
			{
				"key": "B",
				"text": "Use Google App Engine with a JAX-RS Jersey Java-based framework. Focus on an API for the public"
			},
			{
				"key": "C",
				"text": "Use Google App Engine with the Swagger (Open API Specification) framework. Focus on an API for the public"
			},
			{
				"key": "D",
				"text": "Use Google Container Engine with a Django Python container. Focus on an API for the public"
			},
			{
				"key": "E",
				"text": "Use Google Container Engine with a Tomcat container with the Swagger (Open API Specification) framework. Focus on an API for dealers and partners"
			}
		],
		"correct": "A",
		"explanation": "Google Cloud Endpoints is a managed API-management system that provides capabilities such as security, monitoring, logging, and quotas. Using it with App Engine lets developers focus on the API’s business functionality instead of implementing and maintaining a custom API framework.",
		"learnMore": [{
			"title": "Cloud Endpoints documentation",
			"url": "https://cloud.google.com/endpoints/docs"
		}]
	},
	{
		"id": 139,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/139-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "Your company operates a support-ticketing solution that uses App Engine Standard. The project containing the App Engine application already has a Virtual Private Cloud (VPC) network fully connected to the company's on-premises environment through a Cloud VPN tunnel. You want to allow the App Engine application to communicate with a database running in the company's on-premises environment. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure private Google access for on-premises hosts only."
			},
			{
				"key": "B",
				"text": "Configure private Google access."
			},
			{
				"key": "C",
				"text": "Configure private services access."
			},
			{
				"key": "D",
				"text": "Configure serverless VPC access."
			}
		],
		"correct": "D",
		"explanation": "A Serverless VPC Access connector lets an App Engine Standard service send requests into the connected VPC network. The VPC's existing Cloud VPN connectivity can then route that traffic to the on-premises database. Private Google Access is for reaching Google APIs and services, while Private Services Access establishes private connectivity to supported managed service producers.",
		"learnMore": [{
			"title": "Connecting to a VPC network | App Engine standard environment",
			"url": "https://cloud.google.com/appengine/docs/standard/connecting-vpc"
		}, {
			"title": "Send serverless traffic to a VPC network | Virtual Private Cloud",
			"url": "https://cloud.google.com/vpc/docs/serverless-vpc-access"
		}]
	},
	{
		"id": 140,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/140-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You need to deploy an application on Google Cloud. The application receives traffic over TCP and reads from and writes to the filesystem. It does not support horizontal scaling. Because concurrent access causes corruption, the application process needs exclusive control of the data on the filesystem. The business can accept downtime during an incident, but the application must be available 24/7 to support business operations.\n\nYou need to design this application's architecture on Google Cloud. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use a managed instance group with instances in multiple zones, use Cloud Filestore, and use an Application Load Balancer in front of the instances."
			},
			{
				"key": "B",
				"text": "Use a managed instance group with instances in multiple zones, use Cloud Filestore, and use a passthrough Network Load Balancer in front of the instances."
			},
			{
				"key": "C",
				"text": "Use an unmanaged instance group with an active and standby instance in different zones, use a regional persistent disk, and use an Application Load Balancer in front of the instances."
			},
			{
				"key": "D",
				"text": "Use an unmanaged instance group with an active and standby instance in different zones, use a regional persistent disk, and use a passthrough Network Load Balancer in front of the instances."
			}
		],
		"correct": "D",
		"explanation": "An active-passive pair in separate zones prevents concurrent access to the application data while retaining a standby for failover. A regional persistent disk synchronously replicates storage across two zones and can be attached to the standby VM during failover, which suits an application that permits incident downtime. A passthrough Network Load Balancer supports TCP traffic; an Application Load Balancer does not provide the required TCP load-balancing architecture.",
		"learnMore": [{
			"title": "Build HA services using synchronously replicated disks",
			"url": "https://cloud.google.com/compute/docs/disks/high-availability-regional-persistent-disk"
		}, {
			"title": "External proxy Network Load Balancer overview",
			"url": "https://cloud.google.com/load-balancing/docs/tcp"
		}]
	},
	{
		"id": 141,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/141-ensuring-solution-and-operations-excellence",
		"stem": "The operations manager requests a list of recommended practices she should consider while migrating a J2EE application to the cloud.\n\nWhich three practices should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": "Port the application code to run on Google App Engine"
			},
			{
				"key": "B",
				"text": "Integrate Cloud Dataflow into the application to capture real-time metrics"
			},
			{
				"key": "C",
				"text": "Instrument the application with a monitoring tool like Cloud Monitoring"
			},
			{
				"key": "D",
				"text": "Select an automation framework to reliably provision the cloud infrastructure"
			},
			{
				"key": "E",
				"text": "Deploy a continuous integration tool with automated testing in a staging environment"
			},
			{
				"key": "F",
				"text": "Migrate from MySQL to a managed NoSQL database like Firestore in Datastore mode or Bigtable"
			}
		],
		"correct": "CDE",
		"explanation": "Cloud migrations benefit from application observability, repeatable infrastructure automation, and automated validation before release. Instrumentation and debugging/monitoring help diagnose workload behavior; infrastructure automation improves consistency and reliability; and CI with automated tests in a staging environment detects functional and integration issues before production deployment. A specific App Engine port or a MySQL-to-NoSQL redesign is not inherently required, and Cloud Dataflow is not the standard mechanism for collecting application metrics.",
		"learnMore": [{
			"title": "Migrate to Google Cloud: Best practices for validating a migration plan",
			"url": "https://docs.cloud.google.com/architecture/migration-to-google-cloud-best-practices"
		}, {
			"title": "Automate and manage change",
			"url": "https://docs.cloud.google.com/architecture/framework/operational-excellence/automate-and-manage-change"
		}]
	},
	{
		"id": 142,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/142-ensuring-solution-and-operations-excellence",
		"stem": "You created a pipeline that deploys your source-code changes to infrastructure running in self-healing instance groups. One change adversely affects your key performance indicator. You are unsure how to correct it, and investigating could take up to a week.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Log in to a server, and iterate on the fox locally"
			},
			{
				"key": "B",
				"text": "Revert the source code change, and rerun the deployment pipeline"
			},
			{
				"key": "C",
				"text": "Log into the servers with the bad code change, and swap in the previous code"
			},
			{
				"key": "D",
				"text": "Change the instance group template to the previous one, and delete all instances"
			}
		],
		"correct": "B",
		"explanation": "Restore the last known-good source revision and deploy it through the existing pipeline. This rapidly removes the harmful code while maintaining a consistent, repeatable, version-controlled state across all instances; manual server changes can create drift and may be replaced by the self-healing mechanism. Google Cloud guidance recommends controlled deployments with rollback mechanisms, and Cloud Deploy rollbacks use a prior successful release.",
		"learnMore": [{
			"title": "Automate and manage change",
			"url": "https://cloud.google.com/architecture/framework/operational-excellence/automate-and-manage-change"
		}, {
			"title": "Roll back a target",
			"url": "https://cloud.google.com/deploy/docs/roll-back"
		}]
	},
	{
		"id": 143,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/143-designing-and-planning-a-cloud-solution-architecture",
		"stem": "For this question, use the Mountkirk Games case study.\n\nYou need to analyze and define the technical architecture for Mountkirk Games’ compute workloads. In light of the Mountkirk Games business and technical requirements, what should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create network load balancers. Use preemptible Compute Engine instances."
			},
			{
				"key": "B",
				"text": "Create network load balancers. Use non-preemptible Compute Engine instances."
			},
			{
				"key": "C",
				"text": "Create a global load balancer with managed instance groups and autoscaling policies. Use preemptible Compute Engine instances."
			},
			{
				"key": "D",
				"text": "Create a global load balancer with managed instance groups and autoscaling policies. Use non-preemptible Compute Engine instances."
			}
		],
		"correct": "D",
		"explanation": "A global load balancer routes players to healthy, appropriate regional capacity, while managed instance groups with autoscaling add and remove Compute Engine instances as demand changes. Standard, non-preemptible instances are required for the game-serving tier because preemptible VMs can be terminated by Compute Engine and are intended for workloads that can tolerate interruption.",
		"learnMore": [{
			"title": "Load balancing and scaling | Compute Engine",
			"url": "https://cloud.google.com/compute/docs/load-balancing-and-autoscaling"
		}, {
			"title": "Preemptible VM instances | Compute Engine",
			"url": "https://cloud.google.com/compute/docs/instances/preemptible"
		}]
	},
	{
		"id": 144,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/144-designing-for-security-and-compliance",
		"stem": "A customer is migrating an existing corporate application from an on-premises data center to Google Cloud Platform. Business owners require minimal disruption to users, and the security team has strict password-storage requirements.\n\nWhich authentication strategy should they use?",
		"choices": [
			{
				"key": "A",
				"text": "Use Password Sync to replicate passwords into Google"
			},
			{
				"key": "B",
				"text": "Federate authentication via SAML 2.0 to the existing Identity Provider"
			},
			{
				"key": "C",
				"text": "Provision users in Google using the Google Cloud Directory Sync tool"
			},
			{
				"key": "D",
				"text": "Ask users to set their Google password to match their corporate password"
			}
		],
		"correct": "B",
		"explanation": "SAML 2.0 federation enables single sign-on through the existing identity provider, so users authenticate with their current corporate credentials. The existing identity provider remains the system that manages passwords and applies its credential policies, avoiding password replication or separate Google passwords. Google Cloud documentation",
		"learnMore": [{
			"title": "Federate Google Cloud with Active Directory",
			"url": "https://docs.cloud.google.com/architecture/identity/federating-gcp-with-active-directory-introduction"
		}, {
			"title": "Overview of Google identity management",
			"url": "https://docs.cloud.google.com/architecture/identity/overview-google-authentication"
		}]
	},
	{
		"id": 145,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/145-ensuring-solution-and-operations-excellence",
		"stem": "Your company’s user-feedback portal consists of a standard LAMP stack replicated across two zones. It is deployed in the us-central1 region and uses autoscaled managed instance groups at every layer except the database. Currently, only a small, selected group of customers can access the portal. Under these conditions, the portal meets a 99,99% availability SLA.\n\nNext quarter, the company will make the portal available to all users, including unauthenticated users. You need to create a resiliency-testing strategy to ensure that the system continues to meet the SLA when additional user load is introduced.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Capture existing users input, and replay captured user load until autoscale is triggered on all layers. At the same time, terminate all resources in one of the zones"
			},
			{
				"key": "B",
				"text": "Create synthetic random user input, replay synthetic load until autoscale logic is triggered on at least one layer, and introduce ג€chaosג€ to the system by terminating random resources on both zones"
			},
			{
				"key": "C",
				"text": "Expose the new system to a larger group of users, and increase group size each day until autoscale logic is triggered on all layers. At the same time, terminate random resources on both zones"
			},
			{
				"key": "D",
				"text": "Capture existing users input, and replay captured user load until resource utilization crosses 80%. Also, derive estimated number of users based on existing user's usage of the app, and deploy enough resources to handle 200% of expected load"
			}
		],
		"correct": "A",
		"explanation": "A representative load replay validates scaling under actual application behavior, and exercising autoscaling across every scalable layer exposes bottlenecks that could prevent the system from serving the expanded audience. Simulating the loss of an entire zone tests the relevant fault domain for a two-zone regional deployment and verifies that the remaining zone can sustain service during the outage. Google Cloud recommends combining load testing with failure scenarios and regularly simulating failures to validate replication and failover strategies.",
		"learnMore": [{
			"title": "Perform testing for recovery from failures",
			"url": "https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures"
		}, {
			"title": "Build highly available systems through resource redundancy",
			"url": "https://docs.cloud.google.com/architecture/framework/reliability/build-highly-available-systems?hl=en"
		}]
	},
	{
		"id": 146,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/146-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company plans to migrate a 10-TB on-premises database export to Cloud Storage. You need to minimize both the time required to complete this activity and the overall cost. The bandwidth between the on-premises environment and Google Cloud is 1 Gbps. You want to follow Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Develop a Dataflow job to read data directly from the database and write it into Cloud Storage."
			},
			{
				"key": "B",
				"text": "Use the Data Transfer appliance to perform an offline migration."
			},
			{
				"key": "C",
				"text": "Use a commercial partner ETL solution to extract the data from the on-premises database and upload it into Cloud Storage."
			},
			{
				"key": "D",
				"text": "Upload the data with gcloud storage cp."
			}
		],
		"correct": "D",
		"explanation": "At 1 Gbps, transferring 10 TB requires about one day under ideal conditions, so it does not meet Google Cloud’s criterion for using Transfer Appliance, which is appropriate when network upload would take more than one week. Cloud Storage data ingress is free; therefore, directly uploading the export with the Google Cloud CLI avoids appliance and shipping overhead while providing the shortest and lowest-cost option.",
		"learnMore": [{
			"title": "Transfer Appliance overview",
			"url": "https://docs.cloud.google.com/transfer-appliance/docs/4.0/overview"
		}, {
			"title": "Cloud Storage pricing",
			"url": "https://cloud.google.com/storage/pricing"
		}]
	},
	{
		"id": 147,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/147-designing-for-security-and-compliance",
		"stem": "Refer to the EHR Healthcare case study for this question. You must define the technical architecture for securely deploying workloads to Google Cloud. You must also ensure that only verified containers are deployed by using Google Cloud services. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Enable Binary Authorization on GKE, and sign containers as part of a CI/CD pipeline."
			},
			{
				"key": "B",
				"text": "Configure Jenkins to utilize Kritis to cryptographically sign a container as part of a CI/CD pipeline."
			},
			{
				"key": "C",
				"text": "Configure Artifact Registry to only allow trusted service accounts to create and deploy containers from the registry."
			},
			{
				"key": "D",
				"text": "Configure Artifact Registry to use vulnerability scanning to confirm that there are no vulnerabilities before deploying the workload."
			}
		],
		"correct": "AB",
		"explanation": "Binary Authorization for GKE enforces deployment policy and can require trusted, cryptographically signed image attestations. Container images can be signed as part of a CI/CD process, including with Kritis-compatible attestation tooling, so GKE permits deployment only after the required signature is verified. Registry access controls and vulnerability scanning alone do not provide deploy-time verification of signed container images.",
		"learnMore": [{
			"title": "Binary Authorization overview",
			"url": "https://cloud.google.com/binary-authorization/docs/overview"
		}, {
			"title": "Get started using the Google Cloud CLI (GKE)",
			"url": "https://cloud.google.com/binary-authorization/docs/getting-started-cli"
		}]
	},
	{
		"id": 148,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/148-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You are analyzing and defining business processes to support your startup’s trial use of GCP, and you do not yet know the consumer demand for your product. Your manager requires that you minimize GCP service costs and follow Google best practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Utilize free tier and sustained use discounts. Provision a staff position for service cost management."
			},
			{
				"key": "B",
				"text": "Utilize free tier and sustained use discounts. Provide training to the team about service cost management."
			},
			{
				"key": "C",
				"text": "Utilize free tier and committed use discounts. Provision a staff position for service cost management."
			},
			{
				"key": "D",
				"text": "Utilize free tier and committed use discounts. Provide training to the team about service cost management."
			}
		],
		"correct": "B",
		"explanation": "Committed use discounts are intended for predictable, steady resource usage and require a one- or three-year commitment, so they are not appropriate when demand is unknown. Eligible sustained use discounts accrue automatically with continued usage, while the free tier helps reduce trial costs. Google Cloud also recommends fostering cost awareness across the organization so team members can make cost-effective decisions, which supports training the team rather than creating a dedicated cost-management position.",
		"learnMore": [{
			"title": "Foster a culture of cost awareness",
			"url": "https://cloud.google.com/architecture/framework/cost-optimization/foster-culture-cost-awareness"
		}, {
			"title": "Sustained use discounts",
			"url": "https://cloud.google.com/compute/docs/sustained-use-discounts"
		}]
	},
	{
		"id": 149,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/149-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Which of TerramEarth's legacy enterprise processes will undergo significant change because of increased adoption of Google Cloud Platform?",
		"choices": [
			{
				"key": "A",
				"text": "Opex/capex allocation, LAN changes, capacity planning"
			},
			{
				"key": "B",
				"text": "Capacity planning, TCO calculations, opex/capex allocation"
			},
			{
				"key": "C",
				"text": "Capacity planning, utilization measurement, data center expansion"
			},
			{
				"key": "D",
				"text": "Data Center expansion, TCO calculations, utilization measurement"
			}
		],
		"correct": "B",
		"explanation": "Google Cloud adoption changes capacity planning from procuring fixed infrastructure to planning and managing elastic cloud capacity. It also requires updated total-cost-of-ownership (TCO) calculations and shifts most resource spending from capital expenditure (CapEx) to consumption-based operational expenditure (OpEx).",
		"learnMore": [{
			"title": "Well-Architected Framework: Cost optimization pillar",
			"url": "https://cloud.google.com/architecture/framework/cost-optimization"
		}, {
			"title": "Optimize resource usage",
			"url": "https://cloud.google.com/architecture/framework/cost-optimization/optimize-resource-usage"
		}]
	},
	{
		"id": 150,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/150-designing-for-security-and-compliance",
		"stem": "For this question, use the Altostrat Media case study. Altostrat uses Apigee for API management and needs to ensure that its APIs are protected from overuse and abuse. You must implement an Apigee feature that controls the total number of API calls for cost management. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set up API key validation."
			},
			{
				"key": "B",
				"text": "Integrate OAuth 2.0 authorization."
			},
			{
				"key": "C",
				"text": "Configure Quota policies."
			},
			{
				"key": "D",
				"text": "Activate XML threat protection."
			}
		],
		"correct": "C",
		"explanation": "An Apigee Quota policy sets the number of requests an API proxy will accept during a defined period, maintains request counters, and rejects subsequent calls when the configured limit is reached. This caps API-call consumption and supports cost management.",
		"learnMore": [{
			"title": "Apigee Quota policy",
			"url": "https://docs.cloud.google.com/apigee/docs/api-platform/reference/policies/quota-policy?hl=en"
		}]
	},
	{
		"id": 151,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/151-designing-for-security-and-compliance",
		"stem": "Company Overview –\n\nAltostrat is a leading organization in the media industry, with an extensive audio and video collection comprising podcasts, interviews, news broadcasts, and documentaries. Its success in providing premium content to a diverse audience requires a content management system that can keep up with the dynamic media landscape.\n\nSolution Concept –\n\nAltostrat wants to modernize its content-management and user-engagement strategies with Google Cloud generative AI. It wants a platform that enables customers through personalized recommendations, natural-language interactions, and seamless self-service support. At the same time, it wants to increase revenue through dynamic pricing, targeted marketing, and personalized product suggestions.\n\nThe seamless integration of AI-powered tools into the existing Google Cloud environment will allow Altostrat to efficiently manage its vast media library, improve user experiences, and unlock new revenue streams. Google Cloud generative AI will reinforce its leadership in the media industry.\n\nExisting Technical Environment –\n\nAltostrat’s content management and delivery platform uses GKE for scalability and high availability, which are essential for handling its extensive media library. Its broad media library, covering various document, audio, and video formats, is stored in Cloud Storage. To obtain valuable insights into user behavior, content-consumption patterns, and audience demographics, Altostrat uses BigQuery as its primary data warehouse. It also uses Cloud Run functions for serverless execution of event-driven tasks such as video transcoding, metadata extraction, and personalized content recommendations.\n\nAlthough Altostrat has made significant progress in cloud adoption, it also retains some legacy on-premises systems for specific workflows such as content ingestion and archival. These systems are planned for modernization and migration to Google Cloud in the near future. User management and authentication are currently managed through a combination of Google Identity and third-party identity providers. For monitoring and observability, Altostrat uses a mix of native Google Cloud tools, such as Cloud Monitoring, and open-source solutions, such as Prometheus, with alerts mainly sent through email notifications.\n\nBusiness Requirements –\n\nAccelerate and improve the reliability of operational workflows across all environments. [Google Cloud + On-premises]\n\nSimplify infrastructure management for rapid application deployment.\n\nOptimize cloud storage costs while preserving high availability and scalability for media content.\n\nEnable natural-language interaction with the platform and 24/7 user support.\n\nAutomatically create concise summaries of media content.\n\nExtract rich metadata from media assets using NLP and computer vision.\n\nDetect and filter inappropriate content.\n\nAnalyze media content to identify trends and extract insights.\n\nInform content strategy and decision-making with data.\n\nTechnical Requirements –\n\nModernize CI/CD for containerized deployments using a centralized management platform.\n\nProvide secure, high-performance hybrid-cloud connectivity for data ingestion.\n\nProvide scalable, high-performing Kubernetes environments both on-premises and in the cloud.\n\nOptimize cloud storage costs for increasing media volumes.\n\nDesign AI-powered detection of harmful content.\n\nEnsure AI systems are auditable and their decisions are explainable.\n\nUse LLMs and conversational AI for personalized experiences and content virality.\n\nDevelop advanced chatbots with natural-language understanding to deliver personalized assistance.\n\nProvide automated summarization for diverse media.\n\nExecutive Statement –\n\nAt Altostrat, we are adopting the next frontier of artificial intelligence to transform our content strategy. By harnessing generative AI, we will deliver an unparalleled user experience by empowering our audience with intelligent tools for content discovery, personalized recommendations, and seamless interaction. Reliability and cost management are our highest priorities. This strategic initiative will deepen engagement, build customer loyalty, and unlock new revenue streams through targeted marketing and tailored content offerings. We envision a future in which AI-driven innovation is central to our business, leading to greater company success and exceptional value for our customers.\n\nFor this question, refer to the Altostrat Media case study. Altostrat keeps a large media-content library, including sensitive interviews and documentaries, in Cloud Storage. It is concerned with the confidentiality of this content and wants to prevent unauthorized access. You need to implement a Google-recommended solution that is simple to integrate and gives Altostrat control and auditability over the encryption keys. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure Cloud Storage to use server-side encryption with Google-managed encryption keys. Create a bucket policy to restrict access to only authorized Google groups and required service accounts."
			},
			{
				"key": "B",
				"text": "Use Cloud Storage default encryption at rest. Implement fine-grained access control using IAM roles and groups to restrict access to sensitive buckets"
			},
			{
				"key": "C",
				"text": "Implement client-side encryption before uploading it to Cloud Storage. Store the encryption keys in a HashiCorp Vault instance deployed on Google Kubernetes Engine (GKE). Implement fine-grained access control to sensitive Cloud Storage buckets using IAM roles."
			},
			{
				"key": "D",
				"text": "Use customer-managed encryption keys (CMEK) for all Cloud Storage buckets storing sensitive media content. Implement fine-grained access control using IAM roles and groups to restrict access to sensitive buckets."
			}
		],
		"correct": "D",
		"explanation": "Customer-managed encryption keys (CMEK) use Cloud KMS with Cloud Storage, giving the organization control over key permissions, rotation, lifecycle, and protection settings while providing key-usage audit logs. Applying CMEK to buckets containing sensitive media and restricting bucket access through IAM roles and groups provides managed encryption with appropriate access control.",
		"learnMore": [{
			"title": "Customer-managed encryption keys | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/encryption/customer-managed-keys"
		}, {
			"title": "Use customer-managed encryption keys | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/encryption/using-customer-managed-keys"
		}]
	},
	{
		"id": 152,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/152-designing-for-security-and-compliance",
		"stem": "The Dress4Win security team has turned off external SSH access to production virtual machines (VMs) on Google Cloud Platform (GCP).\n\nThe operations team must remotely administer the VMs, build and push Docker containers, and manage Google Cloud Storage objects. What can they do?",
		"choices": [
			{
				"key": "A",
				"text": "Grant the operations engineer access to use Google Cloud Shell."
			},
			{
				"key": "B",
				"text": "Configure a VPN connection to GCP to allow SSH access to the cloud VMs."
			},
			{
				"key": "C",
				"text": "Develop a new access request process that grants temporary SSH access to cloud VMs when an operations engineer needs to perform a task."
			},
			{
				"key": "D",
				"text": "Have the development team build an API service that allows the operations team to execute specific remote procedure calls to accomplish their tasks."
			}
		],
		"correct": "A",
		"explanation": "Google Cloud Shell is a browser-based, authenticated administrative environment with the Google Cloud CLI, Docker, and gsutil preinstalled. With appropriately assigned IAM permissions, operations personnel can manage Google Cloud resources, build and push container images, and work with Cloud Storage without reopening external SSH access to production VMs.",
		"learnMore": [{
			"title": "How Cloud Shell works",
			"url": "https://docs.cloud.google.com/shell/docs/how-cloud-shell-works"
		}]
	},
	{
		"id": 153,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/153-managing-implementation",
		"stem": "You create a Python script that connects to Google BigQuery from a Google Compute Engine virtual machine. The script prints errors saying that it cannot connect to BigQuery.\n\nWhat should you do to correct the script?",
		"choices": [
			{
				"key": "A",
				"text": "Install the latest BigQuery API client library for Python"
			},
			{
				"key": "B",
				"text": "Run your script on a new virtual machine with the BigQuery access scope enabled"
			},
			{
				"key": "C",
				"text": "Create a new service account with BigQuery access and execute your script with that user"
			},
			{
				"key": "D",
				"text": "Install the bq component for gcloud with the command gcloud components install bq."
			}
		],
		"correct": "B",
		"explanation": "Applications running on a Compute Engine VM use the VM’s attached service-account credentials, and the VM’s access scopes can further restrict calls made by client libraries. A VM configured without a BigQuery-compatible scope cannot use its token to call BigQuery; a VM with the BigQuery access scope enabled can, provided its service account has the required IAM permissions.",
		"learnMore": [{
			"title": "Authenticate workloads to Google Cloud APIs using service accounts",
			"url": "https://cloud.google.com/compute/docs/access/authenticate-workloads"
		}, {
			"title": "Service accounts for Compute Engine",
			"url": "https://cloud.google.com/compute/docs/access/service-accounts"
		}]
	},
	{
		"id": 154,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/154-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You need to decrease the number of unplanned rollbacks caused by erroneous production deployments in your company’s web-hosting platform. Improvements to the QA/Test processes achieved an 80% reduction.\n\nWhich additional two approaches can you use to further reduce the rollbacks?",
		"choices": [
			{
				"key": "A",
				"text": "Introduce a green-blue deployment model"
			},
			{
				"key": "B",
				"text": "Replace the QA environment with canary releases"
			},
			{
				"key": "C",
				"text": "Fragment the monolithic platform into microservices"
			},
			{
				"key": "D",
				"text": "Reduce the platform's dependency on relational database systems"
			},
			{
				"key": "E",
				"text": "Replace the platform's relational database systems with a NoSQL database"
			}
		],
		"correct": "AC",
		"explanation": "Blue-green deployment preserves a known-good production environment, enabling traffic to be switched back promptly when a new release is defective. A microservices architecture limits deployments and rollbacks to individual services, reducing the scope and impact of a faulty change. Database technology changes do not inherently prevent deployment errors or reduce rollback frequency, and canary releases complement rather than replace QA.",
		"learnMore": []
	},
	{
		"id": 155,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/155-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Mountkirk Games plans to establish a real-time analytics platform for its new game. The new platform must satisfy their technical requirements.\n\nWhich combination of Google technologies meets all of these requirements?",
		"choices": [
			{
				"key": "A",
				"text": "Kubernetes Engine, Cloud Pub/Sub, and Cloud SQL"
			},
			{
				"key": "B",
				"text": "Cloud Dataflow, Cloud Storage, Cloud Pub/Sub, and BigQuery"
			},
			{
				"key": "C",
				"text": "Cloud SQL, Cloud Storage, Cloud Pub/Sub, and Cloud Dataflow"
			},
			{
				"key": "D",
				"text": "Cloud Dataproc, Cloud Pub/Sub, Cloud SQL, and Cloud Dataflow"
			},
			{
				"key": "E",
				"text": "Cloud Pub/Sub, Compute Engine, Cloud Storage, and Cloud Dataproc"
			}
		],
		"correct": "B",
		"explanation": "Cloud Pub/Sub ingests game events asynchronously, Cloud Dataflow performs scalable stream processing and transformation, Cloud Storage provides durable object storage, and BigQuery supplies the analytics data warehouse. This is the standard Google Cloud pattern for streaming data from Pub/Sub through Dataflow into BigQuery, with Cloud Storage supporting pipeline storage needs.",
		"learnMore": [{
			"title": "Dataflow overview",
			"url": "https://docs.cloud.google.com/dataflow/docs/overview"
		}, {
			"title": "Stream from Pub/Sub to BigQuery",
			"url": "https://docs.cloud.google.com/dataflow/docs/tutorials/dataflow-stream-to-bigquery"
		}]
	},
	{
		"id": 156,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/156-ensuring-solution-and-operations-excellence",
		"stem": "You are assisting the QA team in rolling out a new load-testing tool to test the scalability of your primary cloud services running on Google Compute Engine with Cloud Bigtable.\n\nWhich three requirements should they include?",
		"choices": [
			{
				"key": "A",
				"text": "Ensure that the load tests validate the performance of Cloud Bigtable"
			},
			{
				"key": "B",
				"text": "Create a separate Google Cloud project to use for the load-testing environment"
			},
			{
				"key": "C",
				"text": "Schedule the load-testing tool to regularly run against the production environment"
			},
			{
				"key": "D",
				"text": "Ensure all third-party systems your services use is capable of handling high load"
			},
			{
				"key": "E",
				"text": "Instrument the production services to record every transaction for replay by the load-testing tool"
			},
			{
				"key": "F",
				"text": "Instrument the load-testing tool and the target services with detailed logging and metrics collection"
			}
		],
		"correct": "ABF",
		"explanation": "Cloud Bigtable capacity planning requires testing representative application workloads against a Bigtable cluster, because throughput and latency depend on workload, schema, and data characteristics. A separate Google Cloud project isolates the load-testing environment from production resources and controls. Detailed logs and metrics from both the load generator and target services are necessary to measure throughput, latency, errors, and bottlenecks. Load testing should normally use an isolated, production-like environment rather than routinely stressing production.",
		"learnMore": [{
			"title": "Understand performance | Bigtable | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/bigtable/docs/performance"
		}, {
			"title": "Perform testing for recovery from failures | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/architecture/framework/reliability/perform-testing-for-recovery-from-failures"
		}]
	},
	{
		"id": 157,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/157-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company uses Google Kubernetes Engine (GKE) as the platform for all workloads. It has one large GKE cluster containing batch, stateful, and stateless workloads. The GKE cluster is configured with one node pool of 200 nodes. The company needs to lower this cluster’s cost without compromising availability. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a second GKE cluster for the batch workloads only. Allocate the 200 original nodes across both clusters."
			},
			{
				"key": "B",
				"text": "Configure CPU and memory limits on the namespaces in the cluster. Configure all Pods to have a CPU and memory limits."
			},
			{
				"key": "C",
				"text": "Configure a HorizontalPodAutoscaler for all stateless workloads and for all compatible stateful workloads. Configure the cluster to use node auto scaling."
			},
			{
				"key": "D",
				"text": "Change the node pool to use Spot VMs."
			}
		],
		"correct": "C",
		"explanation": "Horizontal Pod Autoscalers scale compatible workloads’ Pod replicas according to demand, while GKE cluster autoscaling resizes node pools within configured minimum and maximum bounds based on the Pods’ resource requirements. This allows the cluster to retain capacity needed for availability during demand increases and to remove unneeded nodes during lower demand, reducing cost.",
		"learnMore": [{
			"title": "Horizontal Pod autoscaling | Google Kubernetes Engine (GKE)",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler"
		}, {
			"title": "About GKE cluster autoscaling | Google Kubernetes Engine (GKE)",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/cluster-autoscaler"
		}]
	},
	{
		"id": 158,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/158-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You need to optimize batch transfers of files into Cloud Storage for Mountkirk Games' new Google Cloud solution. The batch files contain game statistics that must be staged in Cloud Storage and processed by an extract transform load (ETL) tool. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use gsutil to batch move files in sequence."
			},
			{
				"key": "B",
				"text": "Use gsutil to batch copy the files in parallel."
			},
			{
				"key": "C",
				"text": "Use gsutil to extract the files as the first part of ETL."
			},
			{
				"key": "D",
				"text": "Use gsutil to load the files as the last part of ETL."
			}
		],
		"correct": "B",
		"explanation": "Batch game-statistics files should be copied into the Cloud Storage staging location concurrently. Parallel copies maximize transfer throughput for many files, while preserving the original source files for a safe staging workflow before ETL processing.",
		"learnMore": [{
			"title": "gsutil tool | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/gsutil"
		}, {
			"title": "Use Cloud Storage with big data",
			"url": "https://docs.cloud.google.com/storage/docs/working-with-big-data"
		}]
	},
	{
		"id": 159,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/159-designing-for-security-and-compliance",
		"stem": "Refer to the EHR Healthcare case study for this question. You are responsible for designing the Google Cloud network architecture for Google Kubernetes Engine. Following Google best practices and considering EHR Healthcare’s business and technical requirements, what should you do to reduce the attack surface?",
		"choices": [
			{
				"key": "A",
				"text": "Use a private cluster with a private endpoint with authorized networks configured."
			},
			{
				"key": "B",
				"text": "Use a public cluster with firewall rules and Virtual Private Cloud (VPC) routes."
			},
			{
				"key": "C",
				"text": "Use a private cluster with a public endpoint with authorized networks configured."
			},
			{
				"key": "D",
				"text": "Use a public cluster with authorized networks enabled and firewall rules."
			}
		],
		"correct": "A",
		"explanation": "A private GKE cluster with its control plane exposed only through a private endpoint prevents internet clients from connecting to the control plane. Configuring authorized networks additionally limits control-plane access to explicitly trusted IP address ranges, minimizing the exposed attack surface.",
		"learnMore": [{
			"title": "About network isolation in GKE",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/network-isolation"
		}, {
			"title": "Best practices for GKE networking",
			"url": "https://cloud.google.com/kubernetes-engine/docs/best-practices/networking"
		}]
	},
	{
		"id": 160,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/160-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Refer to the Dress4Win case study. Dress4Win is projected to grow to 10 times its current size in 1 year, with related data and traffic growth that follows the existing usage patterns. The CIO has set a target to migrate the production infrastructure to the cloud within the next 6 months. How will you configure the solution to scale for this growth, without major application changes, while still maximizing ROI?",
		"choices": [
			{
				"key": "A",
				"text": "Migrate the web application layer to App Engine, and MySQL to Cloud Datastore, and NAS to Cloud Storage. Deploy RabbitMQ, and deploy Hadoop servers using Deployment Manager."
			},
			{
				"key": "B",
				"text": "Migrate RabbitMQ to Cloud Pub/Sub, Hadoop to BigQuery, and NAS to Compute Engine with Persistent Disk storage. Deploy Tomcat, and deploy Nginx using Deployment Manager."
			},
			{
				"key": "C",
				"text": "Implement managed instance groups for Tomcat and Nginx. Migrate MySQL to Cloud SQL, RabbitMQ to Cloud Pub/Sub, Hadoop to Cloud Dataproc, and NAS to Compute Engine with Persistent Disk storage."
			},
			{
				"key": "D",
				"text": "Implement managed instance groups for the Tomcat and Nginx. Migrate MySQL to Cloud SQL, RabbitMQ to Cloud Pub/Sub, Hadoop to Cloud Dataproc, and NAS to Cloud Storage."
			}
		],
		"correct": "D",
		"explanation": "Managed instance groups provide autoscaling for the Tomcat and Nginx application tiers. Cloud SQL preserves MySQL compatibility, Pub/Sub supplies a managed messaging service, and Dataproc is a managed Hadoop service that reduces cluster-administration overhead. Cloud Storage is elastic managed object storage for NAS-hosted content, avoiding the capacity and operational constraints of Compute Engine persistent disks as data grows.",
		"learnMore": [{
			"title": "Compute Engine managed instance groups",
			"url": "https://cloud.google.com/compute/docs/instance-groups"
		}, {
			"title": "Dataproc documentation",
			"url": "https://cloud.google.com/dataproc/docs"
		}]
	},
	{
		"id": 161,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/161-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Refer to the KnightMotives Automotive case study. KnightMotives has created a dedicated Google Cloud Interconnect with 99.99% availability between its headquarters and two separate metropolitan areas that correspond to the us-central1 and us-east1 Google Cloud regions. To minimize cost and latency between these workloads, you need to ensure that every Google Cloud workload is deployed in these two regions as the VLAN attachment for the Cloud Interconnect. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Schedule an export of all assets via Asset Inventory into BigQuery. Schedule a daily Cloud Run function to query the export and send out an alert if resources are created in regions outside of the allowed list."
			},
			{
				"key": "B",
				"text": "Ensure all deployments are done through Infrastructure as Code using standardized Terraform modules. Configure the region variable of all resources with a default value corresponding to one of the allowed regions."
			},
			{
				"key": "C",
				"text": "Limit the Google Cloud VPC used by the Cloud Interconnect to only have subnets in the allowed regions."
			},
			{
				"key": "D",
				"text": "Configure the Resource Location Restriction constraint organization policy at the organization level, and ensure only the allowed regions are listed."
			}
		],
		"correct": "D",
		"explanation": "The Resource Location Restriction organization policy (gcp.resourceLocations) can enforce an allowlist of supported resource locations across the organization hierarchy, preventing creation of new supported resources outside us-central1 and us-east1. This provides centralized enforcement rather than relying on deployment conventions or detecting violations after resources are created.",
		"learnMore": [{
			"title": "Restrict resource locations",
			"url": "https://cloud.google.com/organization-policy/restrict-locations"
		}, {
			"title": "Create VLAN attachments",
			"url": "https://cloud.google.com/network-connectivity/docs/interconnect/how-to/dedicated/creating-vlan-attachments"
		}]
	},
	{
		"id": 162,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/162-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A global media company is releasing a new web application. Its backend runs on Compute Engine in us-central1 and delivers both static assets (images, CSS, and JavaScript) and dynamic, user-specific content from a Cloud SQL database in the same region. Early feedback from users in Europe and Asia reports substantial page-load delays because static content loads slowly. You need to design a solution that minimizes latency for global users who access the static content. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use a regional external passthrough Network Load Balancer in us-central1 to better distribute the incoming global traffic."
			},
			{
				"key": "B",
				"text": "Enable Cloud CDN for the backend service that serves the static assets, and configure it as part of a global external Application Load Balancer."
			},
			{
				"key": "C",
				"text": "Vertically scale the Compute Engine instances in us-central1 by increasing their machine size."
			},
			{
				"key": "D",
				"text": "Deploy the application frontend service to Compute Engine managed instance groups in regions in Europe and Asia. Use a global external Application Load Balancer to route user traffic to the nearest region."
			},
			{
				"key": "E",
				"text": "Create Cloud SQL read replicas in regions in Europe and Asia, and direct all database read traffic from those continents to their local replica."
			}
		],
		"correct": "BD",
		"explanation": "Cloud CDN caches cacheable static responses at Google edge locations close to users, reducing round-trip time to an origin in us-central1. A global external Application Load Balancer supports multi-region backends and directs traffic toward the closest healthy backend with capacity, so frontend managed instance groups in Europe and Asia can serve regional users with lower latency.",
		"learnMore": [{
			"title": "Cloud CDN overview",
			"url": "https://docs.cloud.google.com/cdn/docs/overview?hl=en"
		}, {
			"title": "Application Load Balancer overview",
			"url": "https://docs.cloud.google.com/load-balancing/docs/application-load-balancer?hl=en"
		}]
	},
	{
		"id": 163,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/163-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your ecommerce platform runs a regional Cloud SQL for PostgreSQL database that stores critical order information. The business requires a recovery time objective (RTO) of less than 10 minutes and a recovery point objective (RPO) of 2 minutes to maintain business continuity during a full regional outage. You must design a disaster-recovery strategy for the Cloud SQL database that satisfies the business's strict RTO and RPO requirements while avoiding operational complexity. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Schedule hourly automated backups of the Cloud SQL instance to a multi-regional Cloud Storage bucket. In a disaster, restore the latest backup to a new instance in a different region."
			},
			{
				"key": "B",
				"text": "Use Database Migration Service to continuously replicate the database to another instance in a different region. In a disaster, redirect application traffic to the replica."
			},
			{
				"key": "C",
				"text": "Configure the Cloud SQL instance with a cross-region read replica. In a disaster, promote the read replica to a standalone, primary instance."
			},
			{
				"key": "D",
				"text": "Configure the primary instance for high availability (HA). In the event of a regional outage, trigger a failover to the standby instance."
			}
		],
		"correct": "C",
		"explanation": "A cross-region Cloud SQL read replica provides a continuously replicated copy in a second region for regional disaster recovery. When the primary region is unavailable, promoting that replica creates a writable standalone primary in the surviving region, providing much faster recovery than backup restoration. Cross-region replication is asynchronous, so replication lag must remain within the 2-minute RPO target. High availability failover operates only between zones in the same region and does not protect against a complete regional outage.",
		"learnMore": [{
			"title": "About disaster recovery (DR) in Cloud SQL",
			"url": "https://docs.cloud.google.com/sql/docs/postgres/intro-to-cloud-sql-disaster-recovery"
		}, {
			"title": "Promote replicas for regional migration or disaster recovery",
			"url": "https://docs.cloud.google.com/sql/docs/postgres/replication/cross-region-replicas"
		}]
	},
	{
		"id": 164,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/164-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You need to optimize performance for an accurate, real-time weather-charting application. Data arrives from 50,000 sensors, each sending 10 readings per second, formatted as a timestamp and sensor reading.\n\nWhere should the data be stored?",
		"choices": [
			{
				"key": "A",
				"text": "Google BigQuery"
			},
			{
				"key": "B",
				"text": "Google Cloud SQL"
			},
			{
				"key": "C",
				"text": "Google Cloud Bigtable"
			},
			{
				"key": "D",
				"text": "Google Cloud Storage"
			}
		],
		"correct": "C",
		"explanation": "Google Cloud Bigtable is a low-latency, scalable wide-column database built for high-throughput time-series and IoT data. It supports large volumes of timestamped sensor writes and low-latency reads needed to render real-time weather charts.",
		"learnMore": [{
			"title": "Bigtable overview",
			"url": "https://docs.cloud.google.com/bigtable/docs/overview"
		}, {
			"title": "Schema design for time series data",
			"url": "https://docs.cloud.google.com/bigtable/docs/schema-design-time-series"
		}]
	},
	{
		"id": 165,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/165-designing-for-security-and-compliance",
		"stem": "You are building a large distributed application with 30 microservices. Each distributed microservice must connect to a database back end, and you need to store the credentials securely.\n\nWhere should the credentials be stored?",
		"choices": [
			{
				"key": "A",
				"text": "In the source code"
			},
			{
				"key": "B",
				"text": "In an environment variable"
			},
			{
				"key": "C",
				"text": "In a secret management system"
			},
			{
				"key": "D",
				"text": "In a config file that has restricted access through ACLs"
			}
		],
		"correct": "C",
		"explanation": "A secret management system is designed for secure, centralized storage and controlled retrieval of credentials. It supports least-privilege access, auditing, and secret rotation, which are particularly important when many microservices require database access. CISA notes that secrets managers securely manage passwords, API keys, and other credential material and avoid insecure plaintext storage in files or environment variables.",
		"learnMore": [{
			"title": "CISA: Cloud Secrets Management Stores",
			"url": "https://www.cisa.gov/eviction-strategies-tool/info-attack/T1555.006"
		}]
	},
	{
		"id": 166,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/166-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "JencoMart has created a version of its application on Google Cloud Platform that serves traffic in Asia. You want to measure success against its business and technical goals.\n\nWhich metrics should you track?",
		"choices": [
			{
				"key": "A",
				"text": "Error rates for requests from Asia"
			},
			{
				"key": "B",
				"text": "Latency difference between US and Asia"
			},
			{
				"key": "C",
				"text": "Total visits, error rates, and latency from Asia"
			},
			{
				"key": "D",
				"text": "Total visits and average latency for users from Asia"
			},
			{
				"key": "E",
				"text": "The number of character sets present in the database"
			}
		],
		"correct": "C",
		"explanation": "Total visits measures user engagement and traffic volume, while error rates and latency measure the reliability and performance experienced by users in Asia. Monitoring all three provides business and technical indicators for the regional application deployment.",
		"learnMore": [{
			"title": "Define reliability based on user-experience goals",
			"url": "https://docs.cloud.google.com/architecture/framework/reliability/define-reliability-based-on-user-experience-goals"
		}, {
			"title": "Detect potential failures by using observability",
			"url": "https://cloud.google.com/architecture/framework/reliability/slo-and-alerts"
		}]
	},
	{
		"id": 167,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/167-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company has a Google Cloud project with three Virtual Private Clouds (VPCs). A Compute Engine instance resides in each VPC. The network subnets do not overlap and must stay separated. The network configuration is shown below.\n\nInstance #1 is an exception and must communicate directly with both Instance #2 and Instance #3 using internal IPs. How should this be accomplished?",
		"choices": [
			{
				"key": "A",
				"text": "Create a cloud router to advertise subnet #2 and subnet #3 to subnet #1."
			},
			{
				"key": "B",
				"text": "Add two additional NICs to Instance #1 with the following configuration: ג€¢ NIC1 ג—‹ VPC: VPC #2 ג—‹ SUBNETWORK: subnet #2 ג€¢ NIC2 ג—‹ VPC: VPC #3 ג—‹ SUBNETWORK: subnet #3 Update firewall rules to enable traffic between instances."
			},
			{
				"key": "C",
				"text": "Create two VPN tunnels via CloudVPN: ג€¢ 1 between VPC #1 and VPC #2. ג€¢ 1 between VPC #2 and VPC #3. Update firewall rules to enable traffic between the instances."
			},
			{
				"key": "D",
				"text": "Peer all three VPCs: ג€¢ Peer VPC #1 with VPC #2. ג€¢ Peer VPC #2 with VPC #3. Update firewall rules to enable traffic between the instances."
			}
		],
		"correct": "B",
		"explanation": "A Compute Engine VM can use multiple network interfaces attached to unique subnets in different VPC networks. Attaching additional interfaces for subnet #2 and subnet #3 to Instance #1 gives it direct internal-IP connectivity to both VPCs while the VPC networks remain separate; the applicable firewall rules must allow the required traffic. VPC Network Peering does not provide transitive routing, so the listed chained peering topology would not connect VPC #1 to VPC #3.",
		"learnMore": [{
			"title": "Multiple network interfaces",
			"url": "https://cloud.google.com/vpc/docs/multiple-interfaces-concepts"
		}, {
			"title": "VPC Network Peering",
			"url": "https://cloud.google.com/vpc/docs/vpc-peering"
		}]
	},
	{
		"id": 168,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/168-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "You need to create a copy of a production Linux virtual machine in the US-Central region. You want to manage and replace the copy easily when the production virtual machine changes. You will deploy the copy as a new instance in a different project in the US-East region.\n\nWhat steps must you take?",
		"choices": [
			{
				"key": "A",
				"text": "Use the Linux dd and netcat commands to copy and stream the root disk contents to a new virtual machine instance in the US-East region."
			},
			{
				"key": "B",
				"text": "Create a snapshot of the root disk and select the snapshot as the root disk when you create a new virtual machine instance in the US-East region."
			},
			{
				"key": "C",
				"text": "Create an image file from the root disk with Linux dd command, create a new virtual machine instance in the US-East region"
			},
			{
				"key": "D",
				"text": "Create a snapshot of the root disk, create an image file in Google Cloud Storage from the snapshot, and create a new virtual machine instance in the US-East region using the image file the root disk."
			}
		],
		"correct": "B",
		"explanation": "Compute Engine standard snapshots provide a managed, portable copy of a boot disk. A snapshot can be shared across projects and used to create a new disk or VM in another region, so taking a new snapshot enables straightforward replacement when the source VM changes.",
		"learnMore": [{
			"title": "Manage disk snapshots",
			"url": "https://cloud.google.com/compute/docs/disks/manage-snapshots"
		}, {
			"title": "About archive and standard disk snapshots",
			"url": "https://cloud.google.com/compute/docs/disks/snapshots"
		}]
	},
	{
		"id": 169,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/169-designing-for-security-and-compliance",
		"stem": "Your organization has decided to limit the use of external IP addresses on instances to approved instances only. You want to enforce this requirement across all of your Virtual Private Clouds (VPCs). What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Remove the default route on all VPCs. Move all approved instances into a new subnet that has a default route to an internet gateway."
			},
			{
				"key": "B",
				"text": "Create a new VPC in custom mode. Create a new subnet for the approved instances, and set a default route to the internet gateway on this new subnet."
			},
			{
				"key": "C",
				"text": "Implement a Cloud NAT solution to remove the need for external IP addresses entirely."
			},
			{
				"key": "D",
				"text": "Set an Organization Policy with a constraint on constraints/compute.vmExternalIpAccess. List the approved instances in the allowedValues list."
			}
		],
		"correct": "D",
		"explanation": "The Organization Policy list constraint constraints/compute.vmExternalIpAccess defines the Compute Engine VM instances that are permitted to use external IPv4 addresses. Applying it at the organization level and specifying the approved instance resource names in allowedValues enforces an allowlist across the organization, including all VPCs.",
		"learnMore": [{
			"title": "Configure static external IP addresses",
			"url": "https://cloud.google.com/compute/docs/ip-addresses/configure-static-external-ip-address"
		}, {
			"title": "Organization policy constraints",
			"url": "https://cloud.google.com/organization-policy/reference/org-policy-constraints"
		}]
	},
	{
		"id": 170,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/170-ensuring-solution-and-operations-excellence",
		"stem": "You have deployed an application to Google Kubernetes Engine (GKE) and are using the Cloud SQL Auth Proxy container to make the Cloud SQL database available to services running on Kubernetes. You are notified that the application is reporting database connection issues. Your company policies require a post-mortem. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use gcloud sql instances restart."
			},
			{
				"key": "B",
				"text": "Validate that the Service Account used by the Cloud SQL Auth Proxy container still has the Cloud Build Editor role."
			},
			{
				"key": "C",
				"text": "In the GCP Console, navigate to Cloud Logging. Consult logs for (GKE) and Cloud SQL."
			},
			{
				"key": "D",
				"text": "In the GCP Console, navigate to Cloud SQL. Restore the latest backup. Use kubectl to restart all pods."
			}
		],
		"correct": "C",
		"explanation": "Cloud Logging contains logs from GKE clusters, pods, and containers, and Cloud SQL Auth Proxy output is useful for diagnosing connection failures. Reviewing the GKE and Cloud SQL logs preserves the evidence needed to identify the failure cause and complete a post-mortem. The proxy identity needs the Cloud SQL Client role or equivalent permissions, rather than the Cloud Build Editor role.",
		"learnMore": [{
			"title": "View GKE logs",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/view-logs"
		}, {
			"title": "Connect using the Cloud SQL Auth Proxy",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/connect-auth-proxy"
		}]
	},
	{
		"id": 171,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/171-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You need to assess your team's readiness for a new GCP project. You must conduct the assessment and create a skills-gap plan that incorporates the business goal of cost optimization. Your team has successfully deployed two GCP projects so far. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Allocate budget for team training. Set a deadline for the new GCP project."
			},
			{
				"key": "B",
				"text": "Allocate budget for team training. Create a roadmap for your team to achieve Google Cloud certification based on job role."
			},
			{
				"key": "C",
				"text": "Allocate budget to hire skilled external consultants. Set a deadline for the new GCP project."
			},
			{
				"key": "D",
				"text": "Allocate budget to hire skilled external consultants. Create a roadmap for your team to achieve Google Cloud certification based on job role."
			}
		],
		"correct": "B",
		"explanation": "A role-based Google Cloud certification roadmap identifies and develops the specific capabilities needed across the team, while training budget enables the team to close those gaps internally. Building internal skills is a cost-conscious way to support future projects after the team has already demonstrated successful GCP delivery, whereas a deadline does not address a skills gap and external consultants add ongoing delivery cost. Google Cloud's cost-optimization guidance emphasizes aligning cloud spending with business value and fostering cost awareness.",
		"learnMore": [{
			"title": "Well-Architected Framework: Cost optimization pillar",
			"url": "https://docs.cloud.google.com/architecture/framework/cost-optimization"
		}, {
			"title": "Professional Cloud Architect Certification",
			"url": "https://cloud.google.com/learn/certification/cloud-architect"
		}]
	},
	{
		"id": 172,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/172-ensuring-solution-and-operations-excellence",
		"stem": "You have an application that uses Vertex AI Feature Store to manage and serve product features for real-time recommendations. You want to monitor the application's performance and health. You need to understand the total duration of a request. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Observe the Request size in your featurestore."
			},
			{
				"key": "B",
				"text": "Monitor the Queries per second for your featurestore."
			},
			{
				"key": "C",
				"text": "Measure the Latency of your requests."
			},
			{
				"key": "D",
				"text": "Track the Online serving throughput of your requests."
			}
		],
		"correct": "C",
		"explanation": "Latency measures the time required for a request to complete, so it directly represents the overall request duration. Request size, queries per second, and online-serving throughput instead describe payload volume or request/serving rate. Vertex AI Feature Store documentation also identifies latency as a consideration for online feature serving.",
		"learnMore": [{
			"title": "Serve features from online store | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/featurestore/latest/serve-feature-values?hl=en"
		}]
	},
	{
		"id": 173,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/173-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your organization stores a significant volume of log data in Cloud Logging. The data engineering team is used to SQL for analysis and needs the ability to build insightful dashboards that visualize log trends and patterns. You want to follow the Google Cloud Well-Architected Framework recommendations to deliver a solution for the data engineering team. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a log sink, and export the data to BigQuery using Pub/Sub. Run queries and visualize the data with Cloud Monitoring dashboards."
			},
			{
				"key": "B",
				"text": "Enable Observability Analytics and run queries in Cloud Monitoring. Visualize the data using Agent Platform Workbench."
			},
			{
				"key": "C",
				"text": "Enable Observability Analytics and run queries in the linked log dataset in BigQuery. Visualize the data with Data Studio dashboards."
			},
			{
				"key": "D",
				"text": "Create a log sink, and export the data to a storage bucket. Create an external table in BigQuery for the data in the bucket. Run queries and visualize the data with Cloud Monitoring dashboards."
			}
		],
		"correct": "C",
		"explanation": "Observability Analytics provides a SQL-based interface for analyzing Cloud Logging data. A linked BigQuery dataset enables BigQuery services to query the log data in place, and Google Cloud specifically identifies Data Studio as a service that can query that linked dataset. This avoids an unnecessary log export and supports SQL-driven dashboarding.",
		"learnMore": [{
			"title": "Query and analyze logs with Observability Analytics",
			"url": "https://cloud.google.com/logging/docs/analyze/query-and-view"
		}, {
			"title": "Configure log buckets",
			"url": "https://cloud.google.com/logging/docs/buckets"
		}]
	},
	{
		"id": 174,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/174-ensuring-solution-and-operations-excellence",
		"stem": "A news-feed web service is running the following code on Google App Engine. At peak load, users report seeing news articles that they have already viewed. What is the most likely cause of this issue?",
		"choices": [
			{
				"key": "A",
				"text": "The session variable is local to just a single instance"
			},
			{
				"key": "B",
				"text": "The session variable is being overwritten in Firestore in Datastore mode"
			},
			{
				"key": "C",
				"text": "The URL of the API needs to be modified to prevent caching"
			},
			{
				"key": "D",
				"text": "The HTTP Expires header needs to be set to -1 stop caching"
			}
		],
		"correct": "A",
		"explanation": "The sessions dictionary is process memory local to one application instance, rather than shared persistent session storage. App Engine can scale to multiple instances and route consecutive requests from the same user to different instances; an instance that lacks the user’s prior in-memory state treats the viewed list as empty and returns previously viewed articles. Google Cloud: How requests are handled",
		"learnMore": [{
			"title": "Google Cloud: How requests are handled",
			"url": "https://docs.cloud.google.com/appengine/docs/standard/how-requests-are-handled"
		}]
	},
	{
		"id": 175,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/175-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You are developing a solution that removes backup files more than 90 days old from your backup Cloud Storage bucket. You want to optimize ongoing Cloud Storage costs.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Write a lifecycle management rule in XML and push it to the bucket with gsutil"
			},
			{
				"key": "B",
				"text": "Write a lifecycle management rule in JSON and push it to the bucket with gsutil"
			},
			{
				"key": "C",
				"text": "Schedule a cron script using gsutil ls ג€\"lr gs://backups/** to find and remove items older than 90 days"
			},
			{
				"key": "D",
				"text": "Schedule a cron script using gsutil ls ג€\"l gs://backups/** to find and remove items older than 90 days and schedule it with cron"
			}
		],
		"correct": "B",
		"explanation": "Cloud Storage Object Lifecycle Management can automatically delete objects once they meet an age condition, such as 90 days. A JSON lifecycle configuration applied with gsutil provides managed, continuous cleanup without maintaining a cron-based listing and deletion process.",
		"learnMore": [{
			"title": "Object Lifecycle Management | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/lifecycle"
		}, {
			"title": "Manage object lifecycles | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/managing-lifecycles"
		}]
	},
	{
		"id": 176,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/176-designing-and-planning-a-cloud-solution-architecture",
		"stem": "An application development team believes that its current logging tool will not satisfy the needs of its new cloud-based product. They want a better tool to capture errors and help analyze historical log data. You want to help them find a solution that meets their needs.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Direct them to download and install the Ops Agent"
			},
			{
				"key": "B",
				"text": "Send them a list of online resources about logging best practices"
			},
			{
				"key": "C",
				"text": "Help them define their requirements and assess viable logging tools"
			},
			{
				"key": "D",
				"text": "Help them upgrade their current tool to take advantage of any new features"
			}
		],
		"correct": "C",
		"explanation": "A sound tool-selection process starts by defining functional and operational requirements—such as error capture, log retention, search, analysis, integrations, cost, and scalability—and evaluating viable tools against those requirements. This ensures the recommendation fits the product’s actual needs rather than prematurely selecting, upgrading, or installing a particular tool.",
		"learnMore": []
	},
	{
		"id": 177,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/177-designing-for-security-and-compliance",
		"stem": "Google Cloud Platform resources are organized hierarchically through organizations, folders, and projects. When Cloud Identity and Access Management (IAM) policies are set at these different levels, what is the effective policy at a specific node in the hierarchy?",
		"choices": [
			{
				"key": "A",
				"text": "The effective policy is determined only by the policy set at the node"
			},
			{
				"key": "B",
				"text": "The effective policy is the policy set at the node and restricted by the policies of its ancestors"
			},
			{
				"key": "C",
				"text": "The effective policy is the union of the policy set at the node and policies inherited from its ancestors"
			},
			{
				"key": "D",
				"text": "The effective policy is the intersection of the policy set at the node and policies inherited from its ancestors"
			}
		],
		"correct": "C",
		"explanation": "Google Cloud IAM allow policies propagate downward through the resource hierarchy. A resource’s effective allow policy is the union of the allow policy set on that resource and the allow policy inherited from its parent resources.",
		"learnMore": [{
			"title": "Using resource hierarchy for access control",
			"url": "https://cloud.google.com/iam/docs/resource-hierarchy-access-control"
		}]
	},
	{
		"id": 178,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/178-designing-for-security-and-compliance",
		"stem": "For this question, refer to the Helicopter Racing League (HRL) case study. HRL recently launched a new regional racing league in Cape Town, South Africa. To provide Cape Town customers with a better user experience, HRL has partnered with the Content Delivery Network provider, Fastly. HRL must allow traffic from all Fastly IP address ranges into its Virtual Private Cloud network (VPC network). You are on the HRL security team and need to configure an update that permits only the Fastly IP address ranges through the External HTTP(S) load balancer. Which command should you use?",
		"choices": [
			{
				"key": "A",
				"text": ""
			},
			{
				"key": "B",
				"text": ""
			},
			{
				"key": "C",
				"text": ""
			},
			{
				"key": "D",
				"text": ""
			}
		],
		"correct": "D",
		"explanation": "Google Cloud Armor supports Fastly as the named IP address list sourceiplist-fastly. A Cloud Armor security-policy rule using evaluatePreconfiguredExpr('sourceiplist-fastly') matches the provider-maintained Fastly ranges and can allow that traffic at an external HTTP(S) load balancer, without manually maintaining individual IP ranges.",
		"learnMore": [{
			"title": "Apply Google Threat Intelligence — Google Cloud Armor",
			"url": "https://cloud.google.com/armor/docs/threat-intelligence"
		}]
	},
	{
		"id": 179,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/179-designing-for-security-and-compliance",
		"stem": "Your company has recently enabled Cloud Identity to manage users, and the Google Cloud Organization has also been configured. The security team must secure projects that will belong to the Organization. They want to prevent IAM users outside the domain from being granted permissions going forward. What should they do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure an organization policy to restrict identities by domain."
			},
			{
				"key": "B",
				"text": "Configure an organization policy to block creation of service accounts."
			},
			{
				"key": "C",
				"text": "Configure Cloud Scheduler to trigger a Cloud Run function every hour that removes all users that don't belong to the Cloud Identity domain from all projects."
			},
			{
				"key": "D",
				"text": "Create a technical user (e.g., [email protected]), and give it the project owner role at root organization level. Write a bash script that: ג€¢ Lists all the IAM rules of all projects within the organization. ג€¢ Deletes all users that do not belong to the company domain. Create a Compute Engine instance in a project within the Organization and configure gcloud to be executed with technical user credentials. Configure a cron job that executes the bash script every hour."
			}
		],
		"correct": "A",
		"explanation": "Domain-restricted sharing uses an Organization Policy to limit IAM role grants to identities in an allowed Google Workspace domain or organization principal set. Enforcing this policy at the organization level prevents external-domain principals from being added to IAM allow policies for projects under that organization.",
		"learnMore": [{
			"title": "Restrict identities with domain-restricted sharing",
			"url": "https://docs.cloud.google.com/organization-policy/restrict-domains"
		}]
	},
	{
		"id": 180,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/180-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "A customer is receiving reports that their recently updated Google App Engine application takes approximately 30 seconds to load for some users.\n\nThis behavior was not reported before the update.\n\nWhat strategy should you use?",
		"choices": [
			{
				"key": "A",
				"text": "Work with your ISP to diagnose the problem"
			},
			{
				"key": "B",
				"text": "Open a support ticket to ask for network capture and flow data to diagnose the problem, then roll back your application"
			},
			{
				"key": "C",
				"text": "Roll back to an earlier known good release initially, then use Cloud Trace and Cloud Logging to diagnose the problem in a development/test/staging environment"
			},
			{
				"key": "D",
				"text": "Roll back to an earlier known good release, then push the release again at a quieter period to investigate. Then use Cloud Trace and Cloud Logging to diagnose the problem"
			}
		],
		"correct": "C",
		"explanation": "A known-good App Engine version can be returned to service quickly by migrating traffic back to it, reducing the production impact of a release-induced performance regression. Cloud Trace helps identify where request latency occurs, while Cloud Logging provides correlated application and request data; testing the changed release in a development, test, or staging environment prevents further impact on users.",
		"learnMore": [{
			"title": "App Engine overview: versions and rollback traffic routing",
			"url": "https://cloud.google.com/appengine/docs/an-overview-of-app-engine"
		}, {
			"title": "Test and deploy an App Engine application",
			"url": "https://cloud.google.com/appengine/docs/standard/testing-and-deploying-your-app"
		}]
	},
	{
		"id": 181,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/181-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You use Cloud CDN to serve static HTTP(S) website content hosted on a Compute Engine instance group. You want to increase the cache hit ratio.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Customize the cache keys to omit the protocol from the key."
			},
			{
				"key": "B",
				"text": "Shorten the expiration time of the cached objects."
			},
			{
				"key": "C",
				"text": "Make sure the HTTP(S) header ג€Cache-Regionג€ points to the closest region of your users."
			},
			{
				"key": "D",
				"text": "Replicate the static content in a Cloud Storage bucket. Point CloudCDN toward a load balancer on that bucket."
			}
		],
		"correct": "A",
		"explanation": "For identical static content served through both HTTP and HTTPS, excluding the protocol from the Cloud CDN cache key allows requests using either protocol to use the same cached object. This avoids separate cache entries for the same resource and can raise the cache hit ratio.",
		"learnMore": []
	},
	{
		"id": 182,
		"status": "Retired",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/182-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "For this question, use the TerramEarth case study. TerramEarth has chosen to store data files in Cloud Storage. You need to configure a Cloud Storage lifecycle rule to retain 1 year of data while minimizing file storage cost.\n\nWhich two actions should you take?",
		"choices": [
			{
				"key": "A",
				"text": "Create a Cloud Storage lifecycle rule with Age: ג€30ג€, Storage Class: ג€Standardג€, and Action: ג€Set to Coldlineג€, and create a second GCS life-cycle rule with Age: ג€365ג€, Storage Class: ג€Coldlineג€, and Action: ג€Deleteג€."
			},
			{
				"key": "B",
				"text": "Create a Cloud Storage lifecycle rule with Age: ג€30ג€, Storage Class: ג€Coldlineג€, and Action: ג€Set to Nearlineג€, and create a second GCS life-cycle rule with Age: ג€91ג€, Storage Class: ג€Coldlineג€, and Action: ג€Set to Nearlineג€."
			},
			{
				"key": "C",
				"text": "Create a Cloud Storage lifecycle rule with Age: ג€90ג€, Storage Class: ג€Standardג€, and Action: ג€Set to Nearlineג€, and create a second GCS life-cycle rule with Age: ג€91ג€, Storage Class: ג€Nearlineג€, and Action: ג€Set to Coldlineג€."
			},
			{
				"key": "D",
				"text": "Create a Cloud Storage lifecycle rule with Age: ג€30ג€, Storage Class: ג€Standardג€, and Action: ג€Set to Coldlineג€, and create a second GCS life-cycle rule with Age: ג€365ג€, Storage Class: ג€Nearlineג€, and Action: ג€Deleteג€."
			}
		],
		"correct": "A",
		"explanation": "Cloud Storage lifecycle management can change Standard objects to Coldline storage, and it can delete objects when they meet an age and storage-class condition. Moving objects to Coldline at 30 days minimizes ongoing storage cost; deleting Coldline objects at 365 days retains them for one year and exceeds Coldline's 90-day minimum storage duration.",
		"learnMore": [{
			"title": "Object Lifecycle Management | Cloud Storage",
			"url": "https://cloud.google.com/storage/docs/lifecycle"
		}, {
			"title": "Storage classes | Cloud Storage",
			"url": "https://cloud.google.com/storage/docs/storage-classes"
		}]
	},
	{
		"id": 183,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/183-designing-for-security-and-compliance",
		"stem": "A company has a networking team and a development team. The development team operates applications on Compute Engine instances containing sensitive data. The development team needs administrative permissions for Compute Engine. The company requires that the networking team manage all network resources. The development team does not want the networking team to access the sensitive data on the instances. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a project with a standalone VPC and assign the Network Admin role to the networking team. 2. Create a second project with a standalone VPC and assign the Compute Admin role to the development team. 3. Use Cloud VPN to join the two VPCs."
			},
			{
				"key": "B",
				"text": "Create a project with a standalone Virtual Private Cloud (VPC), assign the Network Admin role to the networking team, and assign the Compute Admin role to the development team."
			},
			{
				"key": "C",
				"text": "Create a project with a Shared VPC and assign the Network Admin role to the networking team. 2. Create a second project without a VPC, configure it as a Shared VPC service project, and assign the Compute Admin role to the development team."
			},
			{
				"key": "D",
				"text": "Create a project with a standalone VPC and assign the Network Admin role to the networking team. 2. Create a second project with a standalone VPC and assign the Compute Admin role to the development team. 3. Use VPC Peering to join the two VPCs."
			}
		],
		"correct": "C",
		"explanation": "Shared VPC centralizes VPC network resources in a host project while allowing application resources, including Compute Engine instances, to reside in attached service projects. The Network Admin role on the host project manages network resources but does not grant administration of instances and disks in the service project, preserving separation from sensitive workload data. The development team can receive Compute Admin in the service project to manage its Compute Engine resources.",
		"learnMore": [{
			"title": "Shared VPC",
			"url": "https://cloud.google.com/vpc/docs/shared-vpc"
		}, {
			"title": "Compute Engine IAM roles and permissions",
			"url": "https://cloud.google.com/compute/docs/access/iam"
		}]
	},
	{
		"id": 184,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/184-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company runs an application on Google Cloud that gathers data from thousands of globally distributed physical devices. Data is published to Pub/Sub and streamed in real time to an SSD Cloud Bigtable cluster through a Dataflow pipeline.\n\nThe operations team reports that the Cloud Bigtable cluster has a hotspot and that queries are taking longer than expected. You need to fix the issue and stop it from recurring. What action should you take?",
		"choices": [
			{
				"key": "A",
				"text": "Advise your clients to use HBase APIs instead of NodeJS APIs."
			},
			{
				"key": "B",
				"text": "Delete records older than 30 days."
			},
			{
				"key": "C",
				"text": "Review your RowKey strategy and ensure that keys are evenly spread across the alphabet."
			},
			{
				"key": "D",
				"text": "Double the number of nodes you currently have."
			}
		],
		"correct": "C",
		"explanation": "Cloud Bigtable row keys are lexicographically sorted, so a sequential or otherwise concentrated key pattern directs disproportionate reads or writes to a small key range and creates a hotspot. A row-key design that distributes keys evenly across the key space spreads workload across nodes and prevents the hotspot. Adding nodes does not fix a schema-driven hotspot when traffic remains concentrated on the same row or tablet range.",
		"learnMore": [{
			"title": "Schema design best practices | Bigtable",
			"url": "https://cloud.google.com/bigtable/docs/schema-design"
		}, {
			"title": "Scaling | Bigtable",
			"url": "https://cloud.google.com/bigtable/docs/scaling"
		}]
	},
	{
		"id": 185,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/185-designing-and-planning-a-cloud-solution-architecture",
		"stem": "At Dress4Win, an operations engineer needs to create a low-cost solution for remotely archiving copies of database backup files.\n\nThe database files are compressed tar files stored in the existing data center. How should the engineer proceed?",
		"choices": [
			{
				"key": "A",
				"text": "Create a cron script using gsutil to copy the files to a Coldline Storage bucket."
			},
			{
				"key": "B",
				"text": "Create a cron script using gsutil to copy the files to a Regional Storage bucket."
			},
			{
				"key": "C",
				"text": "Create a Cloud Storage Transfer Service Job to copy the files to a Coldline Storage bucket."
			},
			{
				"key": "D",
				"text": "Create a Cloud Storage Transfer Service job to copy the files to a Regional Storage bucket."
			}
		],
		"correct": "C",
		"explanation": "Storage Transfer Service supports scheduled, agent-based transfers from an on-premises file system to Cloud Storage, providing managed and reliable copying of the backup files. Coldline Storage is designed for infrequently accessed data and has lower at-rest storage costs than Regional (Standard) Storage, making it the economical destination among the available choices.",
		"learnMore": [{
			"title": "Transfer from a file system to Cloud Storage",
			"url": "https://cloud.google.com/storage-transfer/docs/create-transfers/agent-based/file-system-to-cloud-storage"
		}, {
			"title": "Cloud Storage storage classes",
			"url": "https://cloud.google.com/storage/docs/storage-classes"
		}]
	},
	{
		"id": 186,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/186-designing-for-security-and-compliance",
		"stem": "You have deployed several instances on Compute Engine. As a security requirement, the instances must not have public IP addresses. There is no VPN connection between Google Cloud and your office, and you need to connect by SSH to a specific machine without breaching the security requirements. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure Cloud NAT on the subnet where the instance is hosted. Create an SSH connection to the Cloud NAT IP address to reach the instance."
			},
			{
				"key": "B",
				"text": "Add all instances to an unmanaged instance group. Configure an external proxy Network Load Balancer with the instance group as a backend. Connect to the instance using the load balancer IP."
			},
			{
				"key": "C",
				"text": "Configure Identity-Aware Proxy (IAP) for the instance and ensure that you have the role of IAP-secured Tunnel User. Use the gcloud command line tool to ssh into the instance."
			},
			{
				"key": "D",
				"text": "Create a bastion host in the network to SSH into the bastion host from your office location. From the bastion host, SSH into the desired instance."
			}
		],
		"correct": "C",
		"explanation": "Identity-Aware Proxy TCP forwarding provides authenticated, authorized SSH access to a Compute Engine VM through an encrypted tunnel without requiring the VM to have a public, routable IP address. The IAP-Secured Tunnel User role grants the required IAP tunnel access, and gcloud compute ssh can use IAP TCP tunneling to reach the specified instance.",
		"learnMore": [{
			"title": "Use IAP for TCP forwarding",
			"url": "https://cloud.google.com/iap/docs/using-tcp-forwarding"
		}, {
			"title": "TCP forwarding overview",
			"url": "https://cloud.google.com/iap/docs/tcp-forwarding-overview"
		}]
	},
	{
		"id": 187,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/187-designing-for-security-and-compliance",
		"stem": "Your organization uses distinct Google Cloud projects for shared services, development, testing, and production.\n\nThe shared services project contains private CI/CD runners and a centralized Artifact Registry.\n\nThe development, testing, and production projects contain the GKE clusters on which applications are deployed.\n\nYou must design an architecture that lets the CI/CD runners connect to the GKE clusters and lets the clusters pull images from Artifact Registry, all through private IP addresses. Direct network traffic among the development, testing, and production environments must, however, be strictly prohibited. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a separate VPC in each of the four projects. Connect each environment's VPC to the shared services VPC through VPC Network Peering."
			},
			{
				"key": "B",
				"text": "Expose the resources in the shared services project using an external load balancer. Implement a firewall rule to limit access."
			},
			{
				"key": "C",
				"text": "Create a separate VPC in each project. Use VPC Network Peering to create a full mesh, connecting every VPC directly to every other VPC."
			},
			{
				"key": "D",
				"text": "Configure the shared services project as a Shared VPC host. Create a single VPC in this host project and attach the environment projects as service projects."
			}
		],
		"correct": "A",
		"explanation": "A hub-and-spoke VPC Network Peering design gives each environment private internal connectivity to the shared-services VPC, allowing access to shared CI/CD and GKE-related resources. VPC Network Peering is not transitive, so environments peered only with shared services cannot communicate with one another through that VPC. Private GKE access to Artifact Registry can use private Google API access, including the restricted VIP configuration where required.",
		"learnMore": [{
			"title": "VPC Network Peering",
			"url": "https://cloud.google.com/vpc/docs/vpc-peering"
		}, {
			"title": "Configure restricted access for GKE private clusters",
			"url": "https://cloud.google.com/artifact-registry/docs/gke-private-clusters"
		}]
	},
	{
		"id": 188,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/188-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You must build and deploy a containerized web application on Google Cloud. The application is highly write-intensive and needs a relational database for its data store. It must be highly available across multiple cloud regions. You want to reduce operational overhead while following Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy the application to GKE clusters in multiple regions and expose the application endpoint with a regional load balancer. Use Cloud SQL as the database."
			},
			{
				"key": "B",
				"text": "Deploy the application to Cloud Run in multiple regions behind a global external Application Load Balancer. Use Spanner as the database."
			},
			{
				"key": "C",
				"text": "Deploy the application to a GKE standard cluster behind a global external Application Load Balancer. Use Firestore as the database with multi-region locations enabled."
			},
			{
				"key": "D",
				"text": "Deploy the application to a GKE standard cluster with a global ingress to expose the application endpoint. Use Bigtable as the database."
			}
		],
		"correct": "B",
		"explanation": "Cloud Run minimizes infrastructure operations for containerized workloads and can be deployed in multiple regions behind a global external Application Load Balancer. Spanner is a fully managed relational database whose multi-region configurations automatically replicate data across regions with strong consistency, support high availability during regional failures, and are designed for scalable transactional workloads.",
		"learnMore": [{
			"title": "Serve traffic from multiple regions | Cloud Run",
			"url": "https://docs.cloud.google.com/run/docs/multiple-regions?hl=en"
		}, {
			"title": "Regional, dual-region, and multi-region configurations | Spanner",
			"url": "https://docs.cloud.google.com/spanner/docs/instance-configurations"
		}]
	},
	{
		"id": 189,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/189-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are designing the network architecture for a public-facing, containerized web application running on Cloud Run. All inbound traffic must be inspected by a Cloud Armor web application firewall (WAF) before it reaches the application. You plan to use an Application Load Balancer with the Cloud Armor policy attached. You must ensure that every public request passes through the load balancer and that attempts to directly access the Cloud Run service through its default *.run.app URL are blocked. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Enable Identity-Aware Proxy (IAP) directly on the Cloud Run service to intercept and validate all incoming requests"
			},
			{
				"key": "B",
				"text": "Create a DNS entry to route traffic to Cloud Armor. Configure Cloud Armor to deny traffic from unknown IP addresses"
			},
			{
				"key": "C",
				"text": "Set the Cloud Run ingress to Allow internal traffic and Cloud Load Balancing, and use a serverless NEG backend on the load balancer"
			},
			{
				"key": "D",
				"text": "Configure a VPC firewall rule with a high priority to deny all traffic that does not originate from the load balancer"
			}
		],
		"correct": "C",
		"explanation": "The Cloud Run Internal and Cloud Load Balancing ingress setting permits internet traffic only through an external Application Load Balancer and rejects direct internet access to the service’s default run.app URL. A serverless NEG is the supported backend that connects the Application Load Balancer to Cloud Run, ensuring Cloud Armor is evaluated on the public request path.",
		"learnMore": [{
			"title": "Restrict network endpoint ingress for Cloud Run services",
			"url": "https://cloud.google.com/run/docs/securing/ingress"
		}, {
			"title": "Integrate Cloud Armor with other Google Cloud products",
			"url": "https://cloud.google.com/armor/docs/integrating-cloud-armor"
		}]
	},
	{
		"id": 190,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/190-designing-for-security-and-compliance",
		"stem": "Your web application must meet the requirements of the European Union's General Data Protection Regulation (GDPR). You are responsible for its technical architecture. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Ensure that your web application only uses native features and services of Google Cloud Platform, because Google already has various certifications and provides ג€pass-onג€ compliance when you use native features."
			},
			{
				"key": "B",
				"text": "Enable the relevant GDPR compliance setting within the GCPConsole for each of the services in use within your application."
			},
			{
				"key": "C",
				"text": "Ensure that Web Security Scanner is part of your test planning strategy in order to pick up any compliance gaps."
			},
			{
				"key": "D",
				"text": "Define a design for the security of data in your web application that meets GDPR requirements."
			}
		],
		"correct": "D",
		"explanation": "GDPR compliance requires workload-specific security and privacy controls. Cloud providers supply infrastructure controls and compliance resources, but the customer remains responsible for securing its application, data, access, configurations, and regulatory use case. The data-security design must therefore meet the applicable GDPR requirements.",
		"learnMore": [{
			"title": "Shared responsibilities and shared fate on Google Cloud",
			"url": "https://docs.cloud.google.com/architecture/framework/security/shared-responsibility-shared-fate"
		}, {
			"title": "Privacy Resource Center",
			"url": "https://cloud.google.com/privacy"
		}]
	},
	{
		"id": 191,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/191-ensuring-solution-and-operations-excellence",
		"stem": "Your company operates a critical, revenue-producing ecommerce application served by a regional managed instance group (MIG) behind an external Application Load Balancer. The operations team is currently overloaded with low-priority notifications and is beginning to ignore alerts. Your team's service level objective (SLO) is to maintain 99.9% availability, measured as the ratio of successful requests (2xx status codes) to total requests. You want to reduce noise from non-critical events and ensure that the team is notified only about actionable issues that threaten the SLO. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Focus on cause-based alerts, creating alerting policies with thresholds for the Compute Engine instances, including CPU utilization, memory usage, disk I/O, and network traffic."
			},
			{
				"key": "B",
				"text": "Create log-based alerts for only the WARN and ERROR log entries generated by the application to ensure that no potential issue is missed."
			},
			{
				"key": "C",
				"text": "Implement an error budget policy based on the availability of the SLO. Create a \"page” alert that triggers only when the rate of burn of the error budget predicts a full exhaustion within the next 24 hours."
			},
			{
				"key": "D",
				"text": "Configure alerts based on predictive metrics. Use the instance count of the MIG as the primary metric to trigger an alert."
			}
		],
		"correct": "C",
		"explanation": "An error-budget burn-rate alert directly monitors the availability SLO and identifies when the allowed 0.1% failure budget is being consumed rapidly enough that the SLO is likely to be violated. Paging on projected exhaustion within 24 hours prioritizes incidents affecting user-observed service health, while avoiding noisy alerts for individual resource metrics, log entries, or instance-count changes that may not endanger availability.",
		"learnMore": [{
			"title": "Alerting on your burn rate | Google Cloud Observability",
			"url": "https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring/alerting-on-budget-burn-rate?hl=en"
		}, {
			"title": "Concepts in service monitoring | Google Cloud Observability",
			"url": "https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring"
		}]
	},
	{
		"id": 192,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/192-designing-for-security-and-compliance",
		"stem": "A company is developing a web-based application. You need to ensure that production deployments are linked to source-code commits and are completely auditable. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Make sure a developer is tagging the code commit with the date and time of commit."
			},
			{
				"key": "B",
				"text": "Make sure a developer is adding a comment to the commit that links to the deployment."
			},
			{
				"key": "C",
				"text": "Make the container tag match the source code commit hash."
			},
			{
				"key": "D",
				"text": "Make sure the developer is tagging the commits with latest."
			}
		],
		"correct": "C",
		"explanation": "Tagging each container image with the source-code commit hash creates a unique, durable association between the deployed artifact and the exact revision that produced it. Commit-hash image tags support version tracking, rollback, and traceability, whereas latest is mutable and manual commit annotations do not establish artifact identity.",
		"learnMore": [{
			"title": "Automate your builds with GitHub Actions",
			"url": "https://docs.docker.com/guides/angular/configure-github-actions/"
		}]
	},
	{
		"id": 193,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/193-designing-for-security-and-compliance",
		"stem": "You work at a financial institution that stores mortgage-loan approval documents in Cloud Storage. Every change to an approval document must be uploaded as a separate approval file, and you need to ensure these documents cannot be deleted or overwritten for the next 5 years. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a retention policy on the bucket for the duration of 5 years. Create a lock on the retention policy."
			},
			{
				"key": "B",
				"text": "Create the bucket with uniform bucket-level access, and grant a service account the role of Object Writer. Use the service account to upload new files."
			},
			{
				"key": "C",
				"text": "Use a customer-managed key for the encryption of the bucket. Rotate the key after 5 years."
			},
			{
				"key": "D",
				"text": "Create the bucket with fine-grained access control, and grant a service account the role of Object Writer. Use the service account to upload new files."
			}
		],
		"correct": "A",
		"explanation": "A Cloud Storage bucket retention policy enforces a minimum retention period for every object in the bucket, preventing deletion or replacement before the period expires. Locking the policy permanently prevents its removal or reduction, preserving the required five-year immutability period.",
		"learnMore": [{
			"title": "Bucket Lock | Cloud Storage",
			"url": "https://cloud.google.com/storage/docs/bucket-lock"
		}, {
			"title": "Use and lock retention policies | Cloud Storage",
			"url": "https://cloud.google.com/storage/docs/using-bucket-lock"
		}]
	},
	{
		"id": 194,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/194-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company runs an enterprise application on Compute Engine that needs high availability and high performance. The application is deployed on two instances across two zones in the same region in active-passive mode. It writes data to a persistent disk. If a single zone fails, that data must be immediately available to the instance in the other zone. You want to maximize performance while minimizing downtime and data loss.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Attach a persistent SSD disk to the first instance. 2. Create a snapshot every hour. 3. In case of a zone outage, recreate a persistent SSD disk in the second instance where data is coming from the created snapshot."
			},
			{
				"key": "B",
				"text": "Create a Cloud Storage bucket. 2. Mount the bucket into the first instance with gcs-fuse. 3. In case of a zone outage, mount the Cloud Storage bucket to the second instance with gcs-fuse."
			},
			{
				"key": "C",
				"text": "Attach a regional SSD persistent disk to the first instance. 2. In case of a zone outage, force-attach the disk to the other instance."
			},
			{
				"key": "D",
				"text": "Attach a local SSD to the first instance disk. 2. Execute an rsync command every hour where the target is a persistent SSD disk attached to the second instance. 3. In case of a zone outage, use the second instance."
			}
		],
		"correct": "C",
		"explanation": "Regional SSD Persistent Disk synchronously replicates every write between two zones in the same region, protecting against a single-zonal failure with minimal recovery point objective. During a zonal outage, force-attaching the regional disk to the standby instance in the surviving replica zone makes the replicated data available without waiting for snapshots or periodic file synchronization.",
		"learnMore": [{
			"title": "About synchronous disk replication",
			"url": "https://docs.cloud.google.com/compute/docs/disks/about-regional-persistent-disk?hl=en"
		}, {
			"title": "Manage failures for regional disks",
			"url": "https://docs.cloud.google.com/compute/docs/disks/repd-failover"
		}]
	},
	{
		"id": 195,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/195-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are designing the architecture for a stateless, public-facing containerized web application. The marketing department uses this web application to run unpredictable flash sales that create sudden, massive spikes in user traffic. The application is a critical revenue driver and must remain available and responsive to users at all times. Your design must automatically accommodate large traffic fluctuations and enable new application versions to be deployed with zero downtime, along with safe and rapid rollback capability. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy the application to a Google Kubernetes Engine (GKE) cluster. Use the Recreate deployment strategy to roll out new application versions."
			},
			{
				"key": "B",
				"text": "Deploy the application to a single, large Compute Engine instance and use a startup script to pull and run the latest container image on boot."
			},
			{
				"key": "C",
				"text": "Deploy the application as a Cloud Run service. Configure request-based auto-scaling and use gradual rollouts by splitting traffic between revisions."
			},
			{
				"key": "D",
				"text": "Deploy the application to a regional Managed Instance Group (MIG). Configure a CPU-based autoscaling policy and use the MIG's rolling update feature for deployments."
			}
		],
		"correct": "C",
		"explanation": "Cloud Run is designed to run stateless containers and automatically scales revisions to serve incoming requests. Its immutable revisions support percentage-based traffic splitting, allowing gradual deployments without interrupting in-flight requests, and traffic can be shifted back to a prior revision for a fast rollback.",
		"learnMore": [{
			"title": "About instance autoscaling in Cloud Run services",
			"url": "https://docs.cloud.google.com/run/docs/about-instance-autoscaling"
		}, {
			"title": "Rollbacks, gradual rollouts, and traffic migration",
			"url": "https://docs.cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration"
		}]
	},
	{
		"id": 196,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/196-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company needs you to build a highly reliable web application with several public APIs as its backend. You do not anticipate high user traffic, but traffic might occasionally spike. You want to use Cloud Load Balancing, and the solution must be cost-effective for users. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Store static content such as HTML and images in Cloud CDN. Host the APIs on App Engine and store the user data in Cloud SQL."
			},
			{
				"key": "B",
				"text": "Store static content such as HTML and images in a Cloud Storage bucket. Host the APIs on a zonal Google Kubernetes Engine cluster with worker nodes in multiple zones, and save the user data in Cloud Spanner."
			},
			{
				"key": "C",
				"text": "Store static content such as HTML and images in Cloud CDN. Use Cloud Run to host the APIs and save the user data in Cloud SQL."
			},
			{
				"key": "D",
				"text": "Store static content such as HTML and images in a Cloud Storage bucket. Use Cloud Run functions to host the APIs and save the user data in Firestore."
			}
		],
		"correct": "C",
		"explanation": "Cloud Run provides on-demand, automatically scaling capacity without requiring infrastructure to be pre-provisioned for peak demand, which suits low baseline traffic with occasional spikes. An external Application Load Balancer supports Cloud Run backends and Cloud CDN can serve static content. Cloud SQL supports regional high-availability configurations for resilient relational data storage.",
		"learnMore": [{
			"title": "What is Cloud Run",
			"url": "https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run"
		}, {
			"title": "Cloud Run pricing",
			"url": "https://cloud.google.com/run/pricing"
		}]
	},
	{
		"id": 197,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/197-managing-implementation",
		"stem": "A development team at your company has built a dockerized HTTPS web application. You need to deploy the application to Google Kubernetes Engine (GKE) and ensure that it scales automatically.\n\nHow should you deploy it to GKE?",
		"choices": [
			{
				"key": "A",
				"text": "Use the Horizontal Pod Autoscaler and enable cluster autoscaling. Use an Ingress resource to load-balance the HTTPS traffic."
			},
			{
				"key": "B",
				"text": "Use the Horizontal Pod Autoscaler and enable cluster autoscaling on the Kubernetes cluster. Use a Service resource of type LoadBalancer to load-balance the HTTPS traffic."
			},
			{
				"key": "C",
				"text": "Enable autoscaling on the Compute Engine instance group. Use an Ingress resource to load-balance the HTTPS traffic."
			},
			{
				"key": "D",
				"text": "Enable autoscaling on the Compute Engine instance group. Use a Service resource of type LoadBalancer to load-balance the HTTPS traffic."
			}
		],
		"correct": "A",
		"explanation": "Horizontal Pod Autoscaler automatically adjusts the number of workload Pods based on configured metrics, while GKE cluster autoscaling adjusts node capacity to accommodate changing Pod demand. A GKE Ingress resource configures an HTTP(S) Application Load Balancer for HTTPS traffic to Services and Pods.",
		"learnMore": [{
			"title": "Horizontal Pod autoscaling | Google Kubernetes Engine (GKE)",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/horizontalpodautoscaler?hl=en"
		}, {
			"title": "Autoscaling a cluster | Google Kubernetes Engine (GKE)",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/cluster-autoscaler?hl=en"
		}]
	},
	{
		"id": 198,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/198-designing-and-planning-a-cloud-solution-architecture",
		"stem": "The team must create a Google Kubernetes Engine (GKE) cluster to host a newly developed application that needs access to third-party services on the internet.\n\nThe company prohibits any Compute Engine instance in Google Cloud from having a public IP address. You need to create a deployment strategy that complies with these guidelines. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure the GKE cluster as a private cluster, and configure Cloud NAT Gateway for the cluster subnet."
			},
			{
				"key": "B",
				"text": "Configure the GKE cluster as a private cluster. Configure Private Google Access on the Virtual Private Cloud (VPC)."
			},
			{
				"key": "C",
				"text": "Configure the GKE cluster as a route-based cluster. Configure Private Google Access on the Virtual Private Cloud (VPC)."
			},
			{
				"key": "D",
				"text": "Create a Compute Engine instance, and install a NAT Proxy on the instance. Configure all workloads on GKE to pass through this proxy to access third-party services on the Internet."
			}
		],
		"correct": "A",
		"explanation": "A private GKE cluster creates nodes without external IP addresses, satisfying the requirement that Compute Engine instances have no public IPs. Cloud NAT supplies outbound internet connectivity for those private nodes and Pods, allowing workloads to call third-party internet services without accepting inbound connections or assigning public IP addresses. Private Google Access is intended for Google APIs and services rather than general internet egress.",
		"learnMore": [{
			"title": "About network isolation in GKE",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/network-isolation"
		}, {
			"title": "Learn GKE networking architecture",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/learn/learn-gke-net-architecture"
		}]
	},
	{
		"id": 199,
		"status": "Retired",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/199-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "For this question, use the Mountkirk Games case study. Which managed storage option satisfies Mountkirk's technical requirement to store game activity in a time-series database service?",
		"choices": [
			{
				"key": "A",
				"text": "Cloud Bigtable"
			},
			{
				"key": "B",
				"text": "Cloud Spanner"
			},
			{
				"key": "C",
				"text": "BigQuery"
			},
			{
				"key": "D",
				"text": "Cloud Datastore"
			}
		],
		"correct": "A",
		"explanation": "Cloud Bigtable is a fully managed, highly scalable NoSQL database designed for high-throughput workloads and supports storing and querying time-series data, making it appropriate for game-activity events recorded over time.",
		"learnMore": [{
			"title": "Bigtable overview",
			"url": "https://docs.cloud.google.com/bigtable/docs/overview"
		}, {
			"title": "Schema design for time series data",
			"url": "https://docs.cloud.google.com/bigtable/docs/schema-design-time-series"
		}]
	},
	{
		"id": 200,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/200-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are moving a critical on-premises inventory-management application to Google Cloud. The application is a monolith with a traditional relational database, and the immediate business objective is a rapid data-center exit. The monolith exposes an API to other business-critical applications.\n\nThe long-term vision is to modernize the application into globally distributed, cloud-native services to support the company’s expansion. You must design the initial cloud architecture so that future modernization causes the least possible disruption to other applications that rely on inventory data. The future modernization might require the API’s structure to change. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Service Directory to register the monolith's endpoint, allowing dependent applications to look up its address and connect directly."
			},
			{
				"key": "B",
				"text": "Implement a managed API facade with Apigee to handle all requests from dependent applications on behalf of the monolith’s backend."
			},
			{
				"key": "C",
				"text": "Use an internal load balancer to provide a stable IP for dependent applications to connect directly to the monolith's native API."
			},
			{
				"key": "D",
				"text": "Provide dependent applications with direct database access by creating secured SQL VIEWs on Cloud SQL for them to query."
			}
		],
		"correct": "B",
		"explanation": "Apigee API proxies act as a managed facade between client applications and backend services. They decouple the consumer-facing API from backend implementation, so the monolith can later be replaced or decomposed and request/response mediation or routing can change without requiring dependent applications to call the native backend API directly.",
		"learnMore": [{
			"title": "Understanding APIs and API proxies | Apigee",
			"url": "https://docs.cloud.google.com/apigee/docs/api-platform/fundamentals/understanding-apis-and-api-proxies"
		}]
	},
	{
		"id": 201,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/201-ensuring-solution-and-operations-excellence",
		"stem": "You configured an autoscaling instance group to handle web traffic for an upcoming launch. After setting the instance group as a backend service for an Application Load Balancer, you observe that virtual machine (VM) instances are terminated and relaunched every minute. The instances have no public IP addresses.\n\nYou verified with the curl command that every instance returns the appropriate web response. You want to make sure that the backend is configured properly.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Ensure that a firewall rules exists to allow source traffic on HTTP/HTTPS to reach the load balancer."
			},
			{
				"key": "B",
				"text": "Assign a public IP to each instance and configure a firewall rule to allow the load balancer to reach the instance public IP."
			},
			{
				"key": "C",
				"text": "Ensure that a firewall rule exists to allow load balancer health checks to reach the instances in the instance group."
			},
			{
				"key": "D",
				"text": "Create a tag on each instance with the name of the load balancer. Configure a firewall rule with the name of the load balancer as the source and the instance tag as the destination."
			}
		],
		"correct": "C",
		"explanation": "Google Cloud load-balancer backends require an ingress firewall rule that allows health-check probes to reach the backend VMs on the health-check protocol and port. If the probes are blocked, the default implied ingress-deny rule causes the backends to be considered unhealthy, which can trigger replacement of instances in a managed instance group. Public IP addresses are not required for backend VMs.",
		"learnMore": [{
			"title": "Cloud Load Balancing firewall rules",
			"url": "https://cloud.google.com/load-balancing/docs/firewall-rules"
		}, {
			"title": "Cloud Load Balancing health checks",
			"url": "https://cloud.google.com/load-balancing/docs/health-checks"
		}]
	},
	{
		"id": 202,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/202-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "Your company is expanding its AI-powered operations across the country and has selected accelerator-based compute for its AI workloads. The batch image-processing workloads are not time-sensitive and can tolerate interruptions. You need to quickly deploy cost-effective accelerator nodes for these batch tasks, while ensuring rapid deployment and data persistence when needed. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy standard VMs with configured accelerators and attached persistent disks."
			},
			{
				"key": "B",
				"text": "Deploy spot VMs with attached persistent disks and implement checkpoint mechanisms."
			},
			{
				"key": "C",
				"text": "Deploy spot VMs with local SSD to reduce time for bursty workloads"
			},
			{
				"key": "D",
				"text": "Deploy Cloud Run functions with ephemeral local SSD."
			}
		],
		"correct": "B",
		"explanation": "Spot VMs provide substantially discounted accelerator compute for fault-tolerant batch workloads, but they can be preempted at any time. Checkpointing preserves job progress, and attached persistent disks keep recoverable data after the Spot VM is stopped or preempted. Local SSD storage is temporary and is unsuitable where persistence is required.",
		"learnMore": [{
			"title": "Spot VMs | Compute Engine",
			"url": "https://cloud.google.com/compute/docs/instances/spot"
		}, {
			"title": "About GPU instances | Compute Engine",
			"url": "https://cloud.google.com/compute/docs/gpus/about-gpus"
		}]
	},
	{
		"id": 203,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/203-ensuring-solution-and-operations-excellence",
		"stem": "To accelerate data retrieval, more vehicles will be upgraded with cellular connections and will be able to send data to the ETL process. The existing FTP process is error-prone and restarts transfer from the beginning of a file whenever a connection fails, which occurs frequently. You want to improve solution reliability and minimize data-transfer time over the cellular connections.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use one Google Container Engine cluster of FTP servers. Save the data to a Multi-Regional bucket. Run the ETL process using data in the bucket"
			},
			{
				"key": "B",
				"text": "Use multiple Google Container Engine clusters running FTP servers located in different regions. Save the data to Multi-Regional buckets in US, EU, and Asia. Run the ETL process using the data in the bucket"
			},
			{
				"key": "C",
				"text": "Directly transfer the files to different Google Cloud Multi-Regional Storage bucket locations in US, EU, and Asia using Google APIs over HTTP(S). Run the ETL process using the data in the bucket"
			},
			{
				"key": "D",
				"text": "Directly transfer the files to a different Google Cloud Regional Storage bucket location in US, EU, and Asia using Google APIs over HTTP(S). Run the ETL process to retrieve the data from each Regional bucket"
			}
		],
		"correct": "D",
		"explanation": "Cloud Storage resumable uploads over HTTP(S) can resume after a communication failure from the byte offset already persisted, avoiding retransmission of the entire file. Placing uploads into regional buckets in the US, EU, and Asia keeps data transfer close to the vehicles’ geographic regions, minimizing latency and transfer time.",
		"learnMore": [{
			"title": "Cloud Storage resumable uploads",
			"url": "https://docs.cloud.google.com/storage/docs/resumable-uploads?hl=en"
		}, {
			"title": "Cloud Storage bucket locations",
			"url": "https://docs.cloud.google.com/storage/docs/bucket-locations"
		}]
	},
	{
		"id": 204,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/204-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You are developing an App Engine application that uses Firestore in Datastore mode as its persistence layer. You must retrieve several root entities whose identifiers you have. You want to minimize the overhead of Firestore in Datastore mode operations. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create the Key object for each Entity and run a batch get operation"
			},
			{
				"key": "B",
				"text": "Create the Key object for each Entity and run multiple get operations, one operation for each entity"
			},
			{
				"key": "C",
				"text": "Use the identifiers to create a query filter and run a batch query operation"
			},
			{
				"key": "D",
				"text": "Use the identifiers to create a query filter and run multiple query operations, one operation for each entity"
			}
		],
		"correct": "A",
		"explanation": "Firestore in Datastore mode can retrieve multiple entities directly from their keys in a single batch lookup. Batch reads have the same operational overhead as a single operation, making them more efficient than separate get operations; queries are unnecessary when the entity identifiers are already known.",
		"learnMore": [{
			"title": "Datastore best practices",
			"url": "https://docs.cloud.google.com/datastore/docs/best-practices"
		}, {
			"title": "Batch lookup | Datastore",
			"url": "https://docs.cloud.google.com/datastore/docs/samples/datastore-batch-lookup"
		}]
	},
	{
		"id": 205,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/205-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You are migrating third-party applications from optimized on-premises virtual machines to Google Cloud. You are uncertain about the optimal CPU and memory settings. The applications show a consistent usage pattern over multiple weeks. You want to optimize resource use at the lowest cost. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create an instance template with the smallest available machine type, and use an image of the third-party application taken from a current on-premises virtual machine. Create a managed instance group that uses average CPU utilization to autoscale the number of instances in the group. Modify the average CPU utilization threshold to optimize the number of instances running."
			},
			{
				"key": "B",
				"text": "Create an App Engine flexible environment, and deploy the third-party application using a Dockerfile and a custom runtime. Set CPU and memory options similar to your application's current on-premises virtual machine in the app.yaml file."
			},
			{
				"key": "C",
				"text": "Create multiple Compute Engine instances with varying CPU and memory options. Install the Ops Agent, and deploy the third-party application on each of them. Run a load test with high traffic levels on the application, and use the results to determine the optimal settings."
			},
			{
				"key": "D",
				"text": "Create a Compute Engine instance with CPU and memory options similar to your application's current on-premises virtual machine. Install the Ops Agent, and deploy the third-party application. Run a load test with normal traffic levels on the application, and follow the Rightsizing Recommendations in the Cloud Console."
			}
		],
		"correct": "D",
		"explanation": "Compute Engine Rightsizing Recommendations analyze CPU and memory utilization from running VMs over time and recommend an appropriate machine type, including smaller configurations when resources are underused. Deploying the workload with settings comparable to the existing VM, observing it under representative normal traffic, and applying those recommendations supports cost-efficient CPU and memory sizing.",
		"learnMore": [{
			"title": "Apply machine type recommendations to VM instances",
			"url": "https://docs.cloud.google.com/compute/docs/instances/apply-machine-type-recommendations-for-instances"
		}]
	},
	{
		"id": 206,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/206-designing-and-planning-a-cloud-solution-architecture",
		"stem": "For this question, refer to the Dress4Win case study. Which compute service can be migrated as-is while still providing an architecture optimized for cloud performance?",
		"choices": [
			{
				"key": "A",
				"text": "Web applications deployed using App Engine standard environment"
			},
			{
				"key": "B",
				"text": "RabbitMQ deployed using an unmanaged instance group"
			},
			{
				"key": "C",
				"text": "Hadoop/Spark deployed using Cloud Dataproc Regional in High Availability mode"
			},
			{
				"key": "D",
				"text": "Jenkins, monitoring, bastion hosts, security scanners services deployed on custom machine types"
			}
		],
		"correct": "C",
		"explanation": "Cloud Dataproc is a managed Hadoop and Spark platform, so it can host the existing analytics and real-time trending workloads without replacing their processing framework. Configuring Dataproc in Hadoop high-availability mode provides three master instances and keeps HDFS and YARN operating through a single master-node failure or reboot, supporting a performant, resilient deployment.",
		"learnMore": [{
			"title": "High availability mode | Dataproc | Google Cloud Documentation",
			"url": "https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/high-availability"
		}, {
			"title": "Dataproc FAQ | Google Cloud Documentation",
			"url": "https://cloud.google.com/dataproc/docs/resources/faq"
		}]
	},
	{
		"id": 207,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/207-ensuring-solution-and-operations-excellence",
		"stem": "Your company runs an application composed of multiple microservices on GKE clusters registered to a fleet. The cluster has both Cloud Service Mesh and Config Sync configured. End users report that the application is responding very slowly. You want to determine which microservice is causing the delay. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use the Service Mesh visualization in the Cloud Console to inspect the telemetry between the microservices."
			},
			{
				"key": "B",
				"text": "Use Config Sync to create a ClusterSelector selecting the relevant cluster. On the Google Cloud Console page for Google Kubernetes Engine, view the Workloads and filter on the cluster. Inspect the configurations of the filtered workloads."
			},
			{
				"key": "C",
				"text": "Use Config Sync to create a namespaceSelector selecting the relevant cluster namespace. On the Google Cloud Console page for Google Kubernetes Engine, visit the workloads and filter on the namespace. Inspect the configurations of the filtered workloads."
			},
			{
				"key": "D",
				"text": "Reinstall istio using the default istio profile in order to collect request latency. Evaluate the telemetry between the microservices in the Cloud Console."
			}
		],
		"correct": "A",
		"explanation": "Cloud Service Mesh telemetry in the Google Cloud console provides service-level latency metrics, service-to-service traffic details, and a topology visualization. Inspecting that visualization and its communication-edge performance reveals the microservice responsible for elevated latency. Config Sync is for managing configuration, not analyzing runtime service latency.",
		"learnMore": [{
			"title": "Observability overview | Cloud Service Mesh",
			"url": "https://docs.cloud.google.com/service-mesh/docs/observability-overview"
		}]
	},
	{
		"id": 208,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/208-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A lead software engineer says that a new application design uses WebSockets and HTTP sessions that are not shared across the web servers. You want to help ensure that the application will operate properly on Google Cloud Platform.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Help the engineer to convert his websocket code to use HTTP streaming"
			},
			{
				"key": "B",
				"text": "Review the encryption requirements for websocket connections with the security team"
			},
			{
				"key": "C",
				"text": "Meet with the cloud operations team and the engineer to discuss load balancer options"
			},
			{
				"key": "D",
				"text": "Help the engineer redesign the application to use a distributed user session service that does not rely on websockets and HTTP sessions."
			}
		],
		"correct": "C",
		"explanation": "Google Cloud HTTP(S)-based Application Load Balancers support WebSockets and can use session affinity to direct related requests from a client to the same backend. Load-balancer options and their affinity behavior should therefore be reviewed with the cloud operations team to accommodate server-local HTTP session state.",
		"learnMore": [{
			"title": "External Application Load Balancer overview",
			"url": "https://cloud.google.com/load-balancing/docs/https"
		}, {
			"title": "Request distribution for external Application Load Balancers",
			"url": "https://cloud.google.com/load-balancing/docs/https/request-distribution"
		}]
	},
	{
		"id": 209,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/209-designing-and-planning-a-cloud-solution-architecture",
		"stem": "To lower costs, the Director of Engineering has directed all developers to migrate their development infrastructure resources from on-premises virtual machines (VMs) to Google Cloud Platform. These resources undergo several start/stop events each day and need state to be retained. You have been asked to design how to run a development environment in Google Cloud while giving the finance department cost visibility.\n\nWhich two steps should you take?",
		"choices": [
			{
				"key": "A",
				"text": "Use the - -no-auto-delete flag on all persistent disks and stop the VM"
			},
			{
				"key": "B",
				"text": "Use the - -auto-delete flag on all persistent disks and terminate the VM"
			},
			{
				"key": "C",
				"text": "Apply VM CPU utilization label and include it in the BigQuery billing export"
			},
			{
				"key": "D",
				"text": "Use Google BigQuery billing export and labels to associate cost to groups"
			},
			{
				"key": "E",
				"text": "Store all state into local SSD, snapshot the persistent disks, and terminate the VM"
			},
			{
				"key": "F",
				"text": "Store all state in Google Cloud Storage, snapshot the persistent disks, and terminate the VM"
			}
		],
		"correct": "AD",
		"explanation": "Persistent Disk provides durable storage that is retained with a stopped VM, and disabling automatic disk deletion protects the disks from deletion with the VM. Cloud Billing export to BigQuery includes resource and project label information, so labels can associate and analyze costs by groups for finance reporting.",
		"learnMore": [{
			"title": "Stop or restart a Compute Engine instance",
			"url": "https://cloud.google.com/compute/docs/instances/stop-start-instance"
		}, {
			"title": "Modify a Persistent Disk or Google Cloud Hyperdisk's settings",
			"url": "https://cloud.google.com/compute/docs/disks/modify-persistent-disk"
		}]
	},
	{
		"id": 210,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/210-designing-and-planning-a-cloud-solution-architecture",
		"stem": "As part of its disaster-recovery plan, your company is attempting to replicate its production MySQL database from its private data center to its GCP project over a Google Cloud VPN connection. It is encountering latency issues and a small degree of packet loss that is interrupting replication.\n\nWhat should it do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure their replication to use UDP."
			},
			{
				"key": "B",
				"text": "Configure a Google Cloud Dedicated Interconnect."
			},
			{
				"key": "C",
				"text": "Restore their database daily using Google Cloud SQL."
			},
			{
				"key": "D",
				"text": "Add additional VPN connections and load balance them."
			},
			{
				"key": "E",
				"text": "Send the replicated transaction to Google Cloud Pub/Sub."
			}
		],
		"correct": "B",
		"explanation": "Dedicated Interconnect creates a direct physical connection between an on-premises network and Google’s network. Cloud Interconnect is intended to provide low-latency, highly available connectivity, which avoids the unreliable VPN path that is causing replication disruption.",
		"learnMore": [{
			"title": "Cloud Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview?hl=en"
		}, {
			"title": "Dedicated Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/dedicated-overview"
		}]
	},
	{
		"id": 211,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/211-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You must develop procedures to validate disaster-recovery resilience for remote recovery using GCP. Your production environment runs on-premises, and you need to create a secure, redundant connection between the on-premises network and the GCP network.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Verify that Dedicated Interconnect can replicate files to GCP. Verify that direct peering can establish a secure connection between your networks if Dedicated Interconnect fails."
			},
			{
				"key": "B",
				"text": "Verify that Dedicated Interconnect can replicate files to GCP. Verify that Cloud VPN can establish a secure connection between your networks if Dedicated Interconnect fails."
			},
			{
				"key": "C",
				"text": "Verify that the Transfer Appliance can replicate files to GCP. Verify that direct peering can establish a secure connection between your networks if the Transfer Appliance fails."
			},
			{
				"key": "D",
				"text": "Verify that the Transfer Appliance can replicate files to GCP. Verify that Cloud VPN can establish a secure connection between your networks if the Transfer Appliance fails."
			}
		],
		"correct": "B",
		"explanation": "Dedicated Interconnect provides direct connectivity between an on-premises network and Google’s network for the primary replication path. Cloud VPN securely extends a peer network to a VPC through encrypted IPsec tunnels, making it an appropriate secure failover connection. Transfer Appliance is intended for bulk data transfer, typically by shipping a physical appliance, rather than continuous remote recovery replication.",
		"learnMore": [{
			"title": "Dedicated Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/dedicated-overview"
		}, {
			"title": "Cloud VPN overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
		}]
	},
	{
		"id": 212,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/212-ensuring-solution-and-operations-excellence",
		"stem": "For this question, refer to the Mountkirk Games case study. Mountkirk Games asks you to design a method to test the analytics platform’s resilience to variations in mobile network latency. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy failure injection software to the game analytics platform that can inject additional latency to mobile client analytics traffic."
			},
			{
				"key": "B",
				"text": "Build a test client that can be run from a mobile phone emulator on a Compute Engine virtual machine, and run multiple copies in Google Cloud Platform regions all over the world to generate realistic traffic."
			},
			{
				"key": "C",
				"text": "Add the ability to introduce a random amount of delay before beginning to process analytics files uploaded from mobile devices."
			},
			{
				"key": "D",
				"text": "Create an opt-in beta of the game that runs on players' mobile devices and collects response times from analytics endpoints running in Google Cloud Platform regions all over the world."
			}
		],
		"correct": "A",
		"explanation": "Controlled fault injection can introduce delays that simulate network latency, allowing the platform’s behavior under the specified failure condition to be measured safely and repeatably. Injecting added latency into mobile-client analytics traffic directly tests tolerance of changing mobile network latency.",
		"learnMore": [{
			"title": "Patterns for scalable and resilient apps",
			"url": "https://cloud.google.com/architecture/scalable-and-resilient-apps"
		}, {
			"title": "Fault Injection Testing overview",
			"url": "https://cloud.google.com/fault-injection-testing/overview"
		}]
	},
	{
		"id": 213,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/213-ensuring-solution-and-operations-excellence",
		"stem": "Your company offers a recommendation engine to retail customers. You provide those retail customers an API through which they can submit a user ID, and the API returns a list of recommendations for that user.\n\nYou are responsible for the API lifecycle and want to ensure stability for your customers if the API undergoes backward-incompatible changes. You want to follow Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a distribution list of all customers to inform them of an upcoming backward-incompatible change at least one month before replacing the old API with the new API."
			},
			{
				"key": "B",
				"text": "Create an automated process to generate API documentation, and update the public API documentation as part of the CI/CD process when deploying an update to the API."
			},
			{
				"key": "C",
				"text": "Use a versioning strategy for the APIs that increases the version number on every backward-incompatible change."
			},
			{
				"key": "D",
				"text": "Use a versioning strategy for the APIs that adds the suffix ג€DEPRECATEDג€ to the current API version number on every backward-incompatible change. Use the current version number for the new API."
			}
		],
		"correct": "C",
		"explanation": "Backward-incompatible changes require a new major API version so existing clients can continue using the version they were built against. Google Cloud recommends incrementing the major version when a change breaks customers' client code, and supports running multiple major API versions concurrently.",
		"learnMore": [{
			"title": "Versioning an API | Cloud Endpoints with OpenAPI",
			"url": "https://docs.cloud.google.com/endpoints/docs/openapi/versioning-an-api?hl=en"
		}]
	},
	{
		"id": 214,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/214-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Refer to the EHR Healthcare case study. You must define the technical architecture for hybrid connectivity between EHR's on-premises systems and Google Cloud. You want to follow Google's recommended practices for production-level applications. Given the EHR Healthcare business and technical requirements, what should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure two Partner Interconnect connections in one metro (City), and make sure the Interconnect connections are placed in different metro zones."
			},
			{
				"key": "B",
				"text": "Configure two VPN connections from on-premises to Google Cloud, and make sure the VPN devices on-premises are in separate racks."
			},
			{
				"key": "C",
				"text": "Configure Direct Peering between EHR Healthcare and Google Cloud, and make sure you are peering at least two Google locations."
			},
			{
				"key": "D",
				"text": "Configure two Dedicated Interconnect connections in one metro (City) and two connections in another metro, and make sure the Interconnect connections are placed in different metro zones."
			}
		],
		"correct": "D",
		"explanation": "Google’s production-level, 99.99% availability topology requires four Cloud Interconnect connections across two metropolitan areas: two Dedicated Interconnect connections in each metro, with the connections in a given metro placed in separate edge availability domains. This design protects connectivity from individual connection failures and avoids coordinated maintenance risk within a metro.",
		"learnMore": [{
			"title": "Topology for production-level applications overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/tutorials/production-level-overview"
		}, {
			"title": "Dedicated Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/dedicated-overview"
		}]
	},
	{
		"id": 215,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/215-designing-for-security-and-compliance",
		"stem": "You are implementing Firestore for Mountkirk Games. Mountkirk Games wants to provide a new game with programmatic access to a legacy game's Firestore database.\n\nAccess must be as restricted as possible. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a service account (SA) in the legacy game's Google Cloud project, add a second SA in the new game's IAM page, and then give the Organization Admin role to both SAs."
			},
			{
				"key": "B",
				"text": "Create a service account (SA) in the legacy game's Google Cloud project, give the SA the Organization Admin role, and then give it the Firebase Admin role in both projects."
			},
			{
				"key": "C",
				"text": "Create a service account (SA) in the legacy game's Google Cloud project, add this SA in the new game's IAM page, and then give it the Firebase Admin role in both projects."
			},
			{
				"key": "D",
				"text": "Create a service account (SA) in the legacy game's Google Cloud project, give it the Firebase Admin role, and then migrate the new game to the legacy game's project."
			}
		],
		"correct": "C",
		"explanation": "Service accounts are IAM principals that can be granted roles on project resources, including projects other than the project in which the service account was created. Granting the service account the Firebase Admin role in each relevant project provides Firebase-level administrative access without the organization-wide privileges of the Organization Admin role or a project migration.",
		"learnMore": [{
			"title": "Manage project access with Firebase IAM",
			"url": "https://firebase.google.com/docs/projects/iam/overview"
		}, {
			"title": "Service accounts overview",
			"url": "https://cloud.google.com/iam/docs/service-account-overview"
		}]
	},
	{
		"id": 216,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/216-designing-for-security-and-compliance",
		"stem": "Your company is developing containerized applications as part of its CI/CD pipeline. To enhance the security and maintainability of the build process, you need to:\n\nIdentify potential vulnerabilities in your container images.\n\nGenerate verifiable metadata about builds for auditing and compliance.\n\nCreate a comprehensive inventory of your application’s dependencies.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Cloud Build to build container images, and then trigger Artifact Analysis on images pushed to Artifact Registry."
			},
			{
				"key": "B",
				"text": "Use Cloud Build to build container images, trigger Binary Authorization, and use Cloud Asset Inventory for tracking and analysis."
			},
			{
				"key": "C",
				"text": "Use Cloud Build to build container images, push the images to Artifact Registry, and use Security Command Center for tracking and analysis."
			},
			{
				"key": "D",
				"text": "Use Cloud Build to build container images, trigger Binary Authorization, and use Security Command Center for tracking and analysis."
			}
		],
		"correct": "A",
		"explanation": "Artifact Analysis scans container images in Artifact Registry for vulnerabilities and detects dependency and license metadata. It can generate an SBOM, which is a machine-readable inventory of an application’s packages and dependencies. Cloud Build can generate verifiable SLSA build provenance for container images stored in Artifact Registry, and Artifact Analysis stores the associated build metadata for audit and compliance use.",
		"learnMore": [{
			"title": "Generate and validate build provenance | Cloud Build",
			"url": "https://docs.cloud.google.com/build/docs/securing-builds/generate-validate-build-provenance"
		}, {
			"title": "Container scanning overview | Artifact Analysis",
			"url": "https://docs.cloud.google.com/artifact-analysis/docs/container-scanning-overview"
		}]
	},
	{
		"id": 217,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/217-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company runs its application workloads on Compute Engine. The applications are deployed in production, acceptance, and development environments. The production environment is business-critical and operates 24/7, whereas the acceptance and development environments are critical only during office hours. Your CFO has asked you to optimize these environments for cost savings during idle periods. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a shell script that uses the gcloud command to change the machine type of the development and acceptance instances to a smaller machine type outside of office hours. Schedule the shell script on one of the production instances to automate the task."
			},
			{
				"key": "B",
				"text": "Use Cloud Scheduler to trigger a Cloud Run function that will stop the development and acceptance environments after office hours and start them just before office hours."
			},
			{
				"key": "C",
				"text": "Deploy the development and acceptance applications on a managed instance group and enable autoscaling."
			},
			{
				"key": "D",
				"text": "Use regular Compute Engine instances for the production environment, and use Spot VMs for the acceptance and development environments."
			}
		],
		"correct": "B",
		"explanation": "Stopping Compute Engine instances outside required hours removes VM CPU usage charges while they are stopped, although attached resources can still incur charges. Scheduling the acceptance and development environments to stop after office hours and start before office hours provides the required availability while reducing idle-time costs; production remains continuously available.",
		"learnMore": [{
			"title": "Schedule a Compute Engine VM to start or stop",
			"url": "https://cloud.google.com/scheduler/docs/start-and-stop-compute-engine-instances-on-a-schedule"
		}, {
			"title": "Suspend, stop, or reset Compute Engine instances",
			"url": "https://cloud.google.com/compute/docs/instances/suspend-stop-reset-instances-overview"
		}]
	},
	{
		"id": 218,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/218-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your web application uses Google Kubernetes Engine to manage several workloads. One workload needs a consistent set of hostnames even after pods scale and relaunch.\n\nWhich Kubernetes feature should you use to achieve this?",
		"choices": [
			{
				"key": "A",
				"text": "StatefulSets"
			},
			{
				"key": "B",
				"text": "Role-based access control"
			},
			{
				"key": "C",
				"text": "Container environment variables"
			},
			{
				"key": "D",
				"text": "Persistent Volumes"
			}
		],
		"correct": "A",
		"explanation": "A StatefulSet manages Pods with persistent, unique identities. Its Pods receive stable ordinal-based names and network identities that are retained across rescheduling, scaling, and replacement, supporting consistent hostnames.",
		"learnMore": [{
			"title": "StatefulSets | Kubernetes",
			"url": "https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/"
		}]
	},
	{
		"id": 219,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/219-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A global financial-services company processes and analyzes a high volume of credit card transactions in real time to detect fraud. The analytics team must also run complex batch queries on the same transaction data for daily reporting.\n\nYou need to design a data-processing solution that supports both real-time and batch processing of the transaction data while minimizing operational overhead and infrastructure management. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Dataprep to ingest the transactions."
			},
			{
				"key": "B",
				"text": "Use Dataflow to process the streaming data."
			},
			{
				"key": "C",
				"text": "Use a Managed Service for Apache Spark cluster for both the streaming and batch workloads."
			},
			{
				"key": "D",
				"text": "Use BigQuery for the batch analytics reports."
			},
			{
				"key": "E",
				"text": "Use Firestore to store and analyze the transaction data."
			}
		],
		"correct": "BD",
		"explanation": "Dataflow is a fully managed, scalable service for streaming data processing, making it appropriate for real-time fraud-detection processing. BigQuery is a fully managed serverless data warehouse for running complex analytical SQL queries and reporting on the transaction data. Together, they meet the real-time and daily batch-reporting requirements without managing processing clusters.",
		"learnMore": [{
			"title": "Dataflow overview",
			"url": "https://cloud.google.com/dataflow/docs/overview"
		}, {
			"title": "BigQuery overview",
			"url": "https://cloud.google.com/bigquery/docs/introduction"
		}]
	},
	{
		"id": 220,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/220-ensuring-solution-and-operations-excellence",
		"stem": "You have created several Linux Spot VM instances with Google Compute Engine. You want to shut down your application properly before the virtual machines are preempted.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a shutdown script named k99.shutdown in the /etc/rc.6.d/ directory"
			},
			{
				"key": "B",
				"text": "Create a shutdown script registered as a xinetd service in Linux and configure a Cloud Monitoring endpoint check to call the service"
			},
			{
				"key": "C",
				"text": "Create a shutdown script and use it as the value for a new metadata entry with the key shutdown-script in the Google Cloud console when you create the new virtual machine instance"
			},
			{
				"key": "D",
				"text": "Create a shutdown script, registered as a xinetd service in Linux, and use the gcloud compute instances add-metadata command to specify the service URL as the value for a new metadata entry with the key shutdown-script-url"
			}
		],
		"correct": "C",
		"explanation": "Compute Engine runs a Linux shutdown script specified in instance metadata with the shutdown-script key when a Spot VM receives a preemption notice, providing a best-effort period of up to 30 seconds for cleanup. Supplying the script as the value of that metadata key during VM creation configures this behavior.",
		"learnMore": [{
			"title": "Create and use preemptible VMs",
			"url": "https://cloud.google.com/compute/docs/instances/create-use-preemptible"
		}, {
			"title": "Run shutdown scripts",
			"url": "https://cloud.google.com/compute/docs/shutdownscript"
		}]
	},
	{
		"id": 221,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/221-ensuring-solution-and-operations-excellence",
		"stem": "Your company has announced that it will outsource operations functions. You want to enable developers to easily stage new versions of a cloud-based application in the production environment, while allowing the outsourced operations team to independently promote staged versions to production. You also want to minimize the solution's operational overhead. Which Google Cloud product should you migrate to?",
		"choices": [
			{
				"key": "A",
				"text": "App Engine"
			},
			{
				"key": "B",
				"text": "GKE On-Prem"
			},
			{
				"key": "C",
				"text": "Compute Engine"
			},
			{
				"key": "D",
				"text": "Google Kubernetes Engine"
			}
		],
		"correct": "A",
		"explanation": "App Engine is a fully managed application platform that supports deploying a new version with traffic promotion disabled, so it can be staged in the production environment. Authorized operators can subsequently migrate traffic to that version independently. This version-and-traffic model requires substantially less infrastructure and cluster administration than Compute Engine or Google Kubernetes Engine.",
		"learnMore": [{
			"title": "Test and deploy your application — App Engine standard environment",
			"url": "https://cloud.google.com/appengine/docs/standard/testing-and-deploying-your-app"
		}, {
			"title": "Migrating traffic — App Engine standard environment",
			"url": "https://cloud.google.com/appengine/docs/standard/migrating-traffic"
		}]
	},
	{
		"id": 222,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/222-designing-for-security-and-compliance",
		"stem": "Your company has a Google Cloud project that uses BigQuery for data warehousing. The VPN tunnel between the on-premises environment and Google Cloud is configured with Cloud VPN. Your security team wants to prevent data exfiltration by malicious insiders, compromised code, and accidental oversharing. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure Private Service Connect."
			},
			{
				"key": "B",
				"text": "Configure VPC Service Controls and configure Private Google Access for on-promises hosts."
			},
			{
				"key": "C",
				"text": "Create a service account, grant the BigQuery JobUser role and Storage Object Viewer role to the service account, and remove all other Identity and Access Management (IAM) access from the project."
			},
			{
				"key": "D",
				"text": "Configure Private Google Access."
			}
		],
		"correct": "B",
		"explanation": "VPC Service Controls creates a security perimeter around BigQuery and other supported Google Cloud services, limiting unauthorized data access and egress even when an identity otherwise has IAM permissions. Private Google Access for on-premises hosts lets hosts connected through Cloud VPN access protected Google APIs through the VPC; using it with the service perimeter supports secure private access from the on-premises environment.",
		"learnMore": [{
			"title": "Overview of VPC Service Controls",
			"url": "https://cloud.google.com/vpc-service-controls/docs/overview"
		}, {
			"title": "Private Google Access with VPC Service Controls",
			"url": "https://cloud.google.com/vpc-service-controls/docs/private-connectivity"
		}]
	},
	{
		"id": 223,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/223-ensuring-solution-and-operations-excellence",
		"stem": "You are monitoring Google Kubernetes Engine (GKE) clusters in a Cloud Monitoring metrics scope. As a Site Reliability Engineer (SRE), you must triage incidents quickly. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Navigate the predefined dashboards in the Cloud Monitoring metrics scope, and then add metrics and create alert policies."
			},
			{
				"key": "B",
				"text": "Navigate the predefined dashboards in the Cloud Monitoring metrics scope, create custom metrics, and install alerting software on a Compute Engine instance."
			},
			{
				"key": "C",
				"text": "Write a shell script that gathers metrics from GKE nodes, publish these metrics to a Pub/Sub topic, export the data to BigQuery, and make a Data Studio dashboard."
			},
			{
				"key": "D",
				"text": "Create a custom dashboard in the Cloud Monitoring metrics scope for each incident, and then add metrics and create alert policies."
			}
		],
		"correct": "A",
		"explanation": "Cloud Monitoring provides predefined GKE dashboards with relevant cluster and workload metrics, and GKE supports alert policies based on Cloud Monitoring metrics. Using these dashboards and configuring appropriate metrics and alert policies provides the built-in workflow for rapid incident detection and triage.",
		"learnMore": [{
			"title": "View observability metrics | Google Kubernetes Engine (GKE)",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/view-observability-metrics"
		}, {
			"title": "Observability for GKE | Google Kubernetes Engine (GKE)",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/observability"
		}]
	},
	{
		"id": 224,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/224-designing-for-security-and-compliance",
		"stem": "You deploy a custom Java application to Google App Engine. The deployment fails and produces the following stack trace.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Upload missing JAR files and redeploy your application."
			},
			{
				"key": "B",
				"text": "Digitally sign all of your JAR files and redeploy your application"
			},
			{
				"key": "C",
				"text": "Recompile the CLoakedServlet class using and MD5 hash instead of SHA1"
			}
		],
		"correct": "B",
		"explanation": "A SHA1 digest error from Java’s JAR verifier means a class file does not match the integrity digest stored in its signed JAR’s manifest. Re-signing the JAR files regenerates signature metadata that matches the deployed contents; missing JARs and changing the class compilation to MD5 do not correct that manifest-digest mismatch.",
		"learnMore": []
	},
	{
		"id": 225,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/225-designing-for-security-and-compliance",
		"stem": "Your web application runs several VM instances in a VPC. You need to limit communication between instances to only the authorized paths and ports, without depending on static IP addresses or subnets because the application can autoscale. How should you restrict communication?",
		"choices": [
			{
				"key": "A",
				"text": "Use separate VPCs to restrict traffic"
			},
			{
				"key": "B",
				"text": "Use firewall rules based on network tags attached to the compute instances"
			},
			{
				"key": "C",
				"text": "Use Cloud DNS and only allow connections from authorized hostnames"
			},
			{
				"key": "D",
				"text": "Use service accounts and configure the web application to authorize particular service accounts to have access"
			}
		],
		"correct": "B",
		"explanation": "VPC firewall rules can use network tags as source and target selectors, so authorized traffic can be limited by protocol and port between appropriately tagged VM instances. Instances created through autoscaling receive the relevant tags without requiring static IP-address or subnet-based rules.",
		"learnMore": []
	},
	{
		"id": 226,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/226-designing-and-planning-a-cloud-solution-architecture",
		"stem": "TerramEarth's CTO wants to use raw data from connected vehicles to help determine approximately when a vehicle operating in the field will experience a catastrophic failure.\n\nYou want analysts to be able to query the vehicle data centrally. Which architecture should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": ""
			},
			{
				"key": "B",
				"text": ""
			},
			{
				"key": "C",
				"text": ""
			},
			{
				"key": "D",
				"text": ""
			}
		],
		"correct": "B",
		"explanation": "App Engine flexible environment can run a customizable, automatically scaling ingestion application for the FTP uploads. Pub/Sub decouples ingestion from processing, and Dataflow can transform the incoming vehicle data. BigQuery is a fully managed analytical data warehouse optimized for large-scale SQL analysis, allowing analysts to centrally query the collected data; Cloud SQL is an operational relational database rather than the appropriate primary store for this analytics workload.",
		"learnMore": [{
			"title": "App Engine flexible environment overview",
			"url": "https://cloud.google.com/appengine/docs/flexible/overview"
		}, {
			"title": "BigQuery overview",
			"url": "https://cloud.google.com/bigquery/docs/introduction"
		}]
	},
	{
		"id": 227,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/227-ensuring-solution-and-operations-excellence",
		"stem": "For this question, refer to the TerramEarth case study.\n\nYou are developing a microservice-based application for TerramEarth that uses Docker containers. You want to follow Google-recommended practices to continuously build the application and store its build artifacts. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure a trigger in Cloud Build for new source changes. Invoke Cloud Build to build container images for each microservice, and tag them using the code commit hash. Push the images to the Container Registry."
			},
			{
				"key": "B",
				"text": "Configure a trigger in Cloud Build for new source changes. The trigger invokes build jobs and build container images for the microservices. Tag the images with a version number, and push them to Cloud Storage."
			},
			{
				"key": "C",
				"text": "Create a Scheduler job to check the repo every minute. For any new change, invoke Cloud Build to build container images for the microservices. Tag the images using the current timestamp, and push them to the Container Registry."
			},
			{
				"key": "D",
				"text": "Configure a trigger in Cloud Build for new source changes. Invoke Cloud Build to build one container image, and tag the image with the label 'latest.' Push the image to the Container Registry."
			}
		],
		"correct": "A",
		"explanation": "Cloud Build triggers can automatically start builds when source changes are pushed. Building a distinct container image for each microservice preserves independent deployability, while tagging each image with its source commit hash provides an immutable, traceable association between the artifact and the code revision. Container images should be stored in a container registry rather than Cloud Storage; current Google Cloud guidance uses Artifact Registry as the successor to Container Registry.",
		"learnMore": [{
			"title": "Cloud Build triggers",
			"url": "https://docs.cloud.google.com/build/docs/triggers"
		}, {
			"title": "Substituting variable values in Cloud Build",
			"url": "https://docs.cloud.google.com/build/docs/configuring-builds/substitute-variable-values"
		}]
	},
	{
		"id": 228,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/228-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company plans to begin using Google Cloud resources but wants to keep its on-premises Active Directory domain controller for identity management.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use the Admin Directory API to authenticate against the Active Directory domain controller."
			},
			{
				"key": "B",
				"text": "Use Google Cloud Directory Sync to synchronize Active Directory usernames with cloud identities and configure SAML SSO."
			},
			{
				"key": "C",
				"text": "Use Cloud Identity-Aware Proxy configured to use the on-premises Active Directory domain controller as an identity provider."
			},
			{
				"key": "D",
				"text": "Use Compute Engine to create an Active Directory (AD) domain controller that is a replica of the on-premises AD domain controller using Google Cloud Directory Sync."
			}
		],
		"correct": "B",
		"explanation": "Google Cloud Directory Sync synchronizes Active Directory users and groups into Cloud Identity, while SAML single sign-on delegates authentication to the external identity provider backed by Active Directory. This keeps the on-premises Active Directory environment as the authoritative identity system and avoids synchronizing passwords.",
		"learnMore": [{
			"title": "Federate Google Cloud with Active Directory",
			"url": "https://docs.cloud.google.com/architecture/identity/federating-gcp-with-active-directory-introduction"
		}, {
			"title": "Active Directory single sign-on",
			"url": "https://docs.cloud.google.com/architecture/identity/federating-gcp-with-active-directory-configuring-single-sign-on?hl=en"
		}]
	},
	{
		"id": 229,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/229-managing-implementation",
		"stem": "A lead engineer created a custom tool to deploy virtual machines in the legacy data center. He wants to migrate this custom tool to the new cloud environment.\n\nYou want to advocate adopting Infrastructure Manager.\n\nWhat are two business risks of migrating to Infrastructure Manager?",
		"choices": [
			{
				"key": "A",
				"text": "Infrastructure Manager uses Python"
			},
			{
				"key": "B",
				"text": "Infrastructure Manager APIs could be deprecated in the future"
			},
			{
				"key": "C",
				"text": "Infrastructure Manager is unfamiliar to the company's engineers"
			},
			{
				"key": "D",
				"text": "Infrastructure Manager requires a Google APIs service account to run"
			},
			{
				"key": "E",
				"text": "Infrastructure Manager can be used to permanently delete cloud resources"
			},
			{
				"key": "F",
				"text": "Infrastructure Manager only supports automation of Google Cloud resources"
			}
		],
		"correct": "BC",
		"explanation": "A managed deployment service can be deprecated or retired, creating lifecycle, migration, and continuity risk. Adopting an unfamiliar deployment system also requires engineers to acquire new skills and operational experience, which creates training, productivity, and delivery risk.",
		"learnMore": []
	},
	{
		"id": 230,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/230-designing-for-security-and-compliance",
		"stem": "Your company has engaged an external auditing firm for a compliance audit. Company governance requires that external auditors be managed through one Google Group, which receives temporary, read-only access to a Cloud Storage bucket named audit-evidence-bucket.\n\nAccess must be traceable to each individual auditor’s identity and remain active only for the audit engagement, which lasts the full month of October. You need a secure access-control approach that avoids administrative overhead and meets the company’s governance policy. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Apply an IAM policy binding that grants the roles/storage.objectViewer role to the Google Group. Configure this binding with a time-based IAM Condition that automatically grants access from October 1 to November 1."
			},
			{
				"key": "B",
				"text": "Create a service account, and grant it the roles/storage.objectViewer role on the bucket. Generate and share Signed URLs for each object in the bucket with an expiration date of November 1."
			},
			{
				"key": "C",
				"text": "Use Cloud Scheduler to run a Cloud Run functions script that adds the IAM binding of roles/storage.objectViewer to the Google Group on October 1 and another that removes the IAM binding on November 1."
			},
			{
				"key": "D",
				"text": "Use Workforce Identity Federation to map the auditors’ group to the Google Group. Bind the roles/storage.objectViewer role to this Google Group. Configure a 1-month session duration on the provider."
			}
		],
		"correct": "A",
		"explanation": "A conditional IAM role binding can grant roles/storage.objectViewer to the required Google Group while a date/time condition limits authorization to the October audit window, such as request.time >= timestamp('YYYY-10-01T00:00:00Z') && request.time < timestamp('YYYY-11-01T00:00:00Z'). Auditors access Cloud Storage using their individual identities as group members, preserving per-user audit attribution. Cloud Storage supports date/time IAM Conditions on bucket policy bindings; uniform bucket-level access must be enabled for conditions set directly on a bucket.",
		"learnMore": [{
			"title": "Identity and Access Management for Cloud Storage",
			"url": "https://cloud.google.com/storage/docs/access-control/iam"
		}, {
			"title": "Set and manage IAM policies on buckets",
			"url": "https://cloud.google.com/storage/docs/access-control/using-iam-permissions"
		}]
	},
	{
		"id": 231,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/231-ensuring-solution-and-operations-excellence",
		"stem": "A Cloud Run service that runs your serverless application cannot connect to an AlloyDB database created with the default configuration. You need to troubleshoot and fix the problem as quickly as possible. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Verify that the Cloud Run service and AlloyDB instance are in the same region."
			},
			{
				"key": "B",
				"text": "Enable Direct VPC egress for the Cloud Run service, and send traffic directly to a VPC."
			},
			{
				"key": "C",
				"text": "Disable the default public IP address of the AlloyDB instance, and use the private IP address in the connection string."
			},
			{
				"key": "D",
				"text": "Create a Cloud SQL instance, and migrate the AlloyDB database to PostgreSQL on Cloud SQL."
			}
		],
		"correct": "B",
		"explanation": "AlloyDB’s default console networking configuration uses private IP connectivity. Configuring Direct VPC egress gives the Cloud Run service a network path to the VPC so it can reach AlloyDB’s private address; private-address traffic can be routed through that VPC. AlloyDB cluster settings, Direct VPC with a VPC network",
		"learnMore": [{
			"title": "AlloyDB cluster settings",
			"url": "https://cloud.google.com/alloydb/docs/cluster-settings"
		}, {
			"title": "Direct VPC with a VPC network",
			"url": "https://cloud.google.com/run/docs/configuring/vpc-direct-vpc"
		}]
	},
	{
		"id": 232,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/232-ensuring-solution-and-operations-excellence",
		"stem": "Dress4Win configured a new Google Stackdriver uptime check for several legacy services, but the Stackdriver dashboard does not show the services as healthy.\n\nWhat should they do?",
		"choices": [
			{
				"key": "A",
				"text": "Install the Stackdriver agent on all of the legacy web servers."
			},
			{
				"key": "B",
				"text": "In the Cloud Platform Console download the list of the uptime servers' IP addresses and create an inbound firewall rule"
			},
			{
				"key": "C",
				"text": "Configure their load balancer to pass through the User-Agent HTTP header when the value matches GoogleStackdriverMonitoring-UptimeChecks (https:// cloud.google.com/monitoring)"
			},
			{
				"key": "D",
				"text": "Configure their legacy web servers to allow requests that contain user-Agent HTTP header when the value matches GoogleStackdriverMonitoring- UptimeChecks (https://cloud.google.com/monitoring)"
			}
		],
		"correct": "B",
		"explanation": "Google Cloud public uptime checks must be able to reach the monitored endpoint. For a service behind a firewall, configure an inbound firewall rule that permits traffic from the published uptime-check server IP addresses.",
		"learnMore": [{
			"title": "List uptime-check server IP addresses",
			"url": "https://docs.cloud.google.com/monitoring/uptime-checks/using-uptime-checks?hl=en"
		}, {
			"title": "Create public uptime checks",
			"url": "https://docs.cloud.google.com/monitoring/uptime-checks?hl=en"
		}]
	},
	{
		"id": 233,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/233-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Refer to the TerramEarth case study for this question. You have decomposed a legacy monolithic application into several containerized RESTful microservices.\n\nYou want to run these microservices on Cloud Run and ensure that the services are highly available with low latency for your customers. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy Cloud Run services to multiple availability zones. Create Cloud Endpoints that point to the services. Create a global HTTP(S) Load Balancing instance and attach the Cloud Endpoints to its backend."
			},
			{
				"key": "B",
				"text": "Deploy Cloud Run services to multiple regions. Create serverless network endpoint groups pointing to the services. Add the serverless NEGs to a backend service that is used by a global HTTP(S) Load Balancing instance."
			},
			{
				"key": "C",
				"text": "Deploy Cloud Run services to multiple regions. In Cloud DNS, create a latency-based DNS name that points to the services."
			},
			{
				"key": "D",
				"text": "Deploy Cloud Run services to multiple availability zones. Create a TCP/IP global load balancer. Add the Cloud Run Endpoints to its backend service."
			}
		],
		"correct": "B",
		"explanation": "Cloud Run services are regional resources, so high availability across regional failures requires deployments in multiple regions. A global external HTTP(S) load balancer uses serverless network endpoint groups (NEGs) as Cloud Run backends and routes users toward the closest available regional backend, reducing latency while providing a multi-region architecture.",
		"learnMore": [{
			"title": "Serve traffic from multiple regions",
			"url": "https://docs.cloud.google.com/run/docs/multiple-regions?hl=en"
		}, {
			"title": "Serverless network endpoint groups overview",
			"url": "https://docs.cloud.google.com/load-balancing/docs/negs/serverless-neg-concepts?authuser=108"
		}]
	},
	{
		"id": 234,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/234-designing-for-security-and-compliance",
		"stem": "You are designing the storage setup for a critical Cloud Storage bucket. The bucket will store trade-confirmation documents for a financial services company. These documents are immutable and function as a legal record. Your design must meet two primary data-protection requirements:\n\nThe system must support rapid recovery of any document accidentally deleted or maliciously overwritten.\n\nAfter a document is written, it must be impossible for anyone, including administrators, to delete or modify it for seven years.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Grant only the roles/storage.objectCreator IAM role to the application's service account. Remove all other admin permissions from the bucket."
			},
			{
				"key": "B",
				"text": "Use Storage Transfer Service to create a daily replication job that synchronizes the bucket to a separate archive bucket in another region."
			},
			{
				"key": "C",
				"text": "Configure an Object Lifecycle Management rule on the bucket to ensure all objects are retained for at least seven years before they can be deleted."
			},
			{
				"key": "D",
				"text": "Enable Object Versioning on the bucket. Additionally, configure the bucket with a Bucket Lock and a retention policy of seven years."
			}
		],
		"correct": "D",
		"explanation": "Object Versioning preserves prior object generations as noncurrent versions when a live object is deleted or replaced, allowing recovery. A Bucket Lock with a seven-year retention policy prevents objects from being deleted or replaced before the retention period expires; locking the policy prevents it from being removed or shortened, including by administrators.",
		"learnMore": [{
			"title": "Object Versioning | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/object-versioning"
		}, {
			"title": "Bucket Lock | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/bucket-lock"
		}]
	},
	{
		"id": 235,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/235-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You want to deploy a Compute Engine application in one VPC spanning two regions. The application must communicate with an on-premises network over VPN.\n\nHow should the VPN be deployed?",
		"choices": [
			{
				"key": "A",
				"text": "Use VPC Network Peering between the VPC and the on-premises network."
			},
			{
				"key": "B",
				"text": "Expose the VPC to the on-premises network using IAM and VPC Sharing."
			},
			{
				"key": "C",
				"text": "Create a global Cloud VPN Gateway with VPN tunnels from each region to the on-premises peer gateway."
			},
			{
				"key": "D",
				"text": "Deploy Cloud VPN Gateway in each region. Ensure that each region has at least one VPN tunnel to the on-premises peer gateway."
			}
		],
		"correct": "D",
		"explanation": "Each Cloud VPN gateway is a regional resource. A multi-region deployment therefore uses a Cloud VPN gateway in each region, with at least one VPN tunnel from each regional gateway to the on-premises peer gateway.",
		"learnMore": [{
			"title": "Cloud VPN overview",
			"url": "https://cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
		}]
	},
	{
		"id": 236,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/236-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company runs an application on Compute Engine that lets users play their favorite music. It has a fixed number of instances. Files reside in Cloud Storage, and the data is streamed directly to users. Users report that they occasionally must try to play popular songs several times before succeeding. You need to improve the application's performance. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Mount the Cloud Storage bucket using gcsfuse on all backend Compute Engine instances. 2. Serve music files directly from the backend Compute Engine instance."
			},
			{
				"key": "B",
				"text": "Create a Cloud Filestore NFS volume and attach it to the backend Compute Engine instances. 2. Download popular songs in Cloud Filestore. 3. Serve music files directly from the backend Compute Engine instance."
			},
			{
				"key": "C",
				"text": "Copy popular songs into CloudSQL as a blob. 2. Update application code to retrieve data from CloudSQL when Cloud Storage is overloaded."
			},
			{
				"key": "D",
				"text": "Create a managed instance group with Compute Engine instances. 2. Create a global load balancer and configure it with two backends: ג—‹ Managed instance group ג—‹ Cloud Storage bucket 3. Enable Cloud CDN on the bucket backend."
			}
		],
		"correct": "D",
		"explanation": "A global external Application Load Balancer can route application traffic to a managed instance group and static media requests to a Cloud Storage backend bucket. Cloud CDN on the backend bucket caches popular music at Google's edge, reducing load on the Cloud Storage origin and improving delivery performance during demand spikes. A managed instance group also allows the Compute Engine application tier to scale beyond the fixed instance count.",
		"learnMore": [{
			"title": "Backend buckets overview",
			"url": "https://docs.cloud.google.com/load-balancing/docs/backend-bucket"
		}, {
			"title": "Set up a backend bucket",
			"url": "https://docs.cloud.google.com/cdn/docs/setting-up-cdn-with-bucket"
		}]
	},
	{
		"id": 237,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/237-ensuring-solution-and-operations-excellence",
		"stem": "You are monitoring Google Kubernetes Engine (GKE) clusters in a Cloud Monitoring metrics scope. As a Site Reliability Engineer (SRE), you must triage incidents rapidly. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Navigate the predefined dashboards in the Cloud Monitoring metrics scope.2. Add metrics and create alert policies."
			},
			{
				"key": "B",
				"text": "Write a shell script that gathers metrics from GKE nodes, and publish these metrics to a Pub/Sub topic.2. Export the data to BigQuery. and make a Data Studio dashboard."
			},
			{
				"key": "C",
				"text": "Create a custom dashboard in the Cloud Monitoring metrics scope for each incident.2. Add metrics and create alert policies."
			},
			{
				"key": "D",
				"text": "Navigate the predefined dashboards in the Cloud Monitoring metrics scope.2. Create custom metrics and install alerting software on a Compute Engine instance."
			}
		],
		"correct": "A",
		"explanation": "Cloud Monitoring provides predefined GKE dashboards for viewing cluster and workload observability metrics, so they support rapid incident investigation without building a new dashboard or data-collection pipeline. Alert policies on the relevant metrics provide proactive notification when monitored conditions are met.",
		"learnMore": [{
			"title": "Collect Prometheus metrics from GKE",
			"url": "https://cloud.google.com/monitoring/integrate/gke"
		}, {
			"title": "View and copy Google Cloud dashboards",
			"url": "https://cloud.google.com/monitoring/charts/predefined-dashboards"
		}]
	},
	{
		"id": 238,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/238-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "TerramEarth's 20 million vehicles are distributed worldwide. Based on each vehicle's location, its telemetry data is stored in a Google Cloud Storage (GCS) regional bucket (US, Europe, or Asia). The CTO has asked you to run a report on the raw telemetry data to identify why vehicles are breaking down after 100 K miles. You want to run this job across all the data.\n\nWhat is the most cost-effective way to run this job?",
		"choices": [
			{
				"key": "A",
				"text": "Move all the data into 1 zone, then launch a Cloud Dataproc cluster to run the job"
			},
			{
				"key": "B",
				"text": "Move all the data into 1 region, then launch a Google Cloud Dataproc cluster to run the job"
			},
			{
				"key": "C",
				"text": "Launch a cluster in each region to preprocess and compress the raw data, then move the data into a multi-region bucket and use a Dataproc cluster to finish the job"
			},
			{
				"key": "D",
				"text": "Launch a cluster in each region to preprocess and compress the raw data, then move the data into a region bucket and use a Cloud Dataproc cluster to finish the job"
			}
		],
		"correct": "D",
		"explanation": "Preprocessing and compressing telemetry in its source regions minimizes the volume of chargeable inter-region data transfer. Consolidating the reduced output in a single regional bucket and running the final Dataproc workload in that same region avoids unnecessary multi-region replication and keeps storage colocated with compute, which reduces latency and transfer costs.",
		"learnMore": [{
			"title": "Cloud Storage pricing",
			"url": "https://cloud.google.com/storage/pricing"
		}, {
			"title": "Dataproc best practices guide",
			"url": "https://cloud.google.com/blog/topics/developers-practitioners/dataproc-best-practices-guide"
		}]
	},
	{
		"id": 239,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/239-designing-for-security-and-compliance",
		"stem": "Your organization needs to manage IAM policies independently for different departments while retaining central control.\n\nWhich approach should you use?",
		"choices": [
			{
				"key": "A",
				"text": "Multiple Organizations with multiple Folders"
			},
			{
				"key": "B",
				"text": "Multiple Organizations, one for each department"
			},
			{
				"key": "C",
				"text": "A single Organization with Folders for each department"
			},
			{
				"key": "D",
				"text": "A single Organization with multiple projects, each with a central owner"
			}
		],
		"correct": "C",
		"explanation": "A single Google Cloud Organization provides centralized ownership and governance. Folders can map to departments and act as IAM policy inheritance boundaries, allowing department-level IAM administration over the projects and resources within each folder.",
		"learnMore": [{
			"title": "Resource Manager overview",
			"url": "https://docs.cloud.google.com/resource-manager/docs/resource-manager-overview"
		}, {
			"title": "Access control for folders with IAM",
			"url": "https://cloud.google.com/resource-manager/docs/access-control-folders"
		}]
	},
	{
		"id": 240,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/240-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are architecting a global social media site on Google Cloud. The site delivers dynamic API content, static assets such as CSS, JS, images, and user-uploaded videos for streaming. You need to minimize latency for every content type for users around the world. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use an external Application Load Balancer to serve your application APIs."
			},
			{
				"key": "B",
				"text": "Use Cloud CDN to serve static assets of your application."
			},
			{
				"key": "C",
				"text": "Use Media CDN to serve static assets of your application"
			},
			{
				"key": "D",
				"text": "Use Memorystore to serve your web application."
			},
			{
				"key": "E",
				"text": "Use a multi-region Cloud Storage bucket to serve your entire web application."
			}
		],
		"correct": "AB",
		"explanation": "A global external Application Load Balancer provides a global anycast front end and routes HTTP(S) application API traffic to appropriate backends. Cloud CDN is optimized to cache static web assets such as CSS, JavaScript, and images at Google’s edge locations. Google Cloud specifically recommends this combination for social-media workloads; Media CDN is optimized for streaming video and high-throughput downloads, not for serving static web assets.",
		"learnMore": [{
			"title": "Choose a CDN product",
			"url": "https://docs.cloud.google.com/cdn/docs/choose-cdn-product"
		}, {
			"title": "Cloud Load Balancing overview",
			"url": "https://docs.cloud.google.com/load-balancing/docs/load-balancing-overview"
		}]
	},
	{
		"id": 241,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/241-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are building a globally scaled frontend for a legacy streaming-backend data API. The API requires events in strict chronological order and without repeated data for correct processing.\n\nWhich products should you deploy to guarantee once-only FIFO (first-in, first-out) data delivery?",
		"choices": [
			{
				"key": "A",
				"text": "Cloud Pub/Sub alone"
			},
			{
				"key": "B",
				"text": "Cloud Pub/Sub to Cloud Dataflow"
			},
			{
				"key": "C",
				"text": "Cloud Pub/Sub to Google Cloud Observability"
			},
			{
				"key": "D",
				"text": "Cloud Pub/Sub to Cloud SQL"
			}
		],
		"correct": "B",
		"explanation": "Pub/Sub alone only guarantees ordering and exactly-once delivery within a single region via ordering keys, so it cannot alone satisfy strict chronological, duplicate-free processing for a globally scaled frontend whose publishers/subscribers span regions. Cloud Dataflow adds the windowing, buffering, and stateful deduplication needed to reorder and dedupe a global stream before it reaches the legacy API, which is why Pub/Sub feeding into Dataflow is required.",
		"learnMore": [{
			"title": "Pub/Sub to Dataflow streaming",
			"url": "https://cloud.google.com/dataflow/docs/concepts/streaming-with-cloud-pubsub"
		}, {
			"title": "Pub/Sub message ordering",
			"url": "https://cloud.google.com/pubsub/docs/ordering"
		}]
	},
	{
		"id": 242,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/242-ensuring-solution-and-operations-excellence",
		"stem": "You are designing an observability strategy for a new microservices application running on Google Kubernetes Engine (GKE). The application contains multiple services (for example, frontend, orders, and payments). During load testing, you see an error in the frontend service logs, but cannot locate the corresponding logs in downstream services to investigate the root cause because the logs are not correlated. You need to implement a solution that lets you follow one user request across every microservice involved in the transaction. The solution must not require developers to manually add correlation logic to application code. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Implement Cloud Trace by ensuring the traceparent header is propagated between microservice calls to link logs to a single trace."
			},
			{
				"key": "B",
				"text": "Configure all containers to write logs to STDOUT/STDERR, and then filter logs by pod name and timestamp in the Logs Explorer."
			},
			{
				"key": "C",
				"text": "Require developers to generate a unique correlation-id at the frontend, and manually add it as a field to every log message in all services."
			},
			{
				"key": "D",
				"text": "Create custom metrics in Cloud Monitoring for error counts in each service and correlate incident spikes using a shared dashboard."
			}
		],
		"correct": "A",
		"explanation": "Cloud Trace uses trace context propagation, including the W3C traceparent header, to associate spans generated by calls across microservices with one trace ID. Cloud Logging can use that trace association to view all logs for the trace, providing request-level troubleshooting without implementing a custom correlation ID in every service.",
		"learnMore": [{
			"title": "Trace context | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/trace/docs/trace-context?hl=en"
		}, {
			"title": "Correlate log entries | Cloud Logging | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/logging/docs/view/correlate-logs"
		}]
	},
	{
		"id": 243,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/243-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company has built a monolithic, three-tier application that lets external users upload and share files. The solution is difficult to enhance and is not reliable. The development team wants to rearchitect the application to use microservices and a fully managed service approach, but must persuade leadership that the effort is valuable. Which advantage(s) should they emphasize to leadership?",
		"choices": [
			{
				"key": "A",
				"text": "The new approach will be significantly less costly, make it easier to manage the underlying infrastructure, and automatically manage the CI/CD pipelines."
			},
			{
				"key": "B",
				"text": "The monolithic solution can be converted to a container with Docker. The generated container can then be deployed into a Kubernetes cluster."
			},
			{
				"key": "C",
				"text": "The new approach will make it easier to decouple infrastructure from application, develop and release new features, manage the underlying infrastructure, manage CI/CD pipelines and perform A/B testing, and scale the solution if necessary."
			},
			{
				"key": "D",
				"text": "The process can be automated with Migrate to Virtual Machines."
			}
		],
		"correct": "C",
		"explanation": "Microservices create loosely coupled components that can be developed, deployed, released, and scaled independently, improving change velocity and resilience compared with a tightly coupled monolith. Fully managed services reduce the operational burden of underlying infrastructure, and managed delivery tooling can provide CI/CD and traffic-splitting capabilities for controlled releases and A/B testing. Google Cloud documents independent deployment and scaling for modular services, managed infrastructure benefits, and deployment traffic splitting.",
		"learnMore": [{
			"title": "Patterns for scalable and resilient apps",
			"url": "https://docs.cloud.google.com/architecture/scalable-and-resilient-apps"
		}, {
			"title": "Automate and manage change",
			"url": "https://docs.cloud.google.com/architecture/framework/operational-excellence/automate-and-manage-change"
		}]
	},
	{
		"id": 244,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/244-designing-for-security-and-compliance",
		"stem": "Your organization must retain metrics from every application for 5 years so they can be analyzed in potential future legal proceedings.\n\nWhich approach should you use?",
		"choices": [
			{
				"key": "A",
				"text": "Grant the security team access to the logs in each Project"
			},
			{
				"key": "B",
				"text": "Configure Cloud Monitoring for all Projects, and export to BigQuery"
			},
			{
				"key": "C",
				"text": "Configure Cloud Monitoring for all Projects with the default retention policies"
			},
			{
				"key": "D",
				"text": "Configure Cloud Monitoring for all Projects, and export to Google Cloud Storage"
			}
		],
		"correct": "B",
		"explanation": "Cloud Monitoring deletes metric data after its applicable retention period, so its default retention cannot satisfy a five-year requirement. Exporting metrics to BigQuery supports long-term retention and SQL-based analysis of historical metric data; the retention configuration must ensure the exported data is not expired before five years.",
		"learnMore": [{
			"title": "Cloud Monitoring metric export",
			"url": "https://docs.cloud.google.com/architecture/monitoring-metric-export?hl=en"
		}, {
			"title": "Retention and latency of metric data",
			"url": "https://docs.cloud.google.com/monitoring/api/v3/latency-n-retention"
		}]
	},
	{
		"id": 245,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/245-designing-for-security-and-compliance",
		"stem": "For this question, refer to the TerramEarth case study. You begin building a new application that uses a few Cloud Functions for the backend. One use case requires Cloud Function func_display to invoke another Cloud Function, func_query. You want func_query to accept invocations only from func_display. You also want to follow Google's recommended best practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a token and pass it in as an environment variable to func_display. When invoking func_query, include the token in the request. Pass the same token to func_query and reject the invocation if the tokens are different."
			},
			{
				"key": "B",
				"text": "Make func_query 'Require authentication.' Create a unique service account and associate it to func_display. Grant the service account invoker role for func_query. Create an id token in func_display and include the token to the request when invoking func_query."
			},
			{
				"key": "C",
				"text": "Make func_query 'Require authentication' and only accept internal traffic. Create those two functions in the same VPC. Create an ingress firewall rule for func_query to only allow traffic from func_display."
			},
			{
				"key": "D",
				"text": "Create those two functions in the same project and VPC. Make func_query only accept internal traffic. Create an ingress firewall for func_query to only allow traffic from func_display. Also, make sure both functions use the same service account."
			}
		],
		"correct": "B",
		"explanation": "Restricting the target function to authenticated invocations, using a dedicated service account for the calling function, and granting that account only the target function’s invoker IAM role implements least-privilege service-to-service authorization. The caller presents an OIDC ID token, allowing the target to authenticate the service account and enforce its IAM permission.",
		"learnMore": [{
			"title": "Authenticate for invocation | Cloud Run functions",
			"url": "https://docs.cloud.google.com/functions/docs/securing/authenticating"
		}, {
			"title": "Get an ID token | Google Cloud Authentication",
			"url": "https://docs.cloud.google.com/docs/authentication/get-id-token"
		}]
	},
	{
		"id": 246,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/246-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "The development team has supplied a Kubernetes Deployment file. You do not yet have any infrastructure and must deploy the application. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use gcloud to create a Kubernetes cluster. Use Deployment Manager to create the deployment."
			},
			{
				"key": "B",
				"text": "Use gcloud to create a Kubernetes cluster. Use kubectl to create the deployment."
			},
			{
				"key": "C",
				"text": "Use kubectl to create a Kubernetes cluster. Use Deployment Manager to create the deployment."
			},
			{
				"key": "D",
				"text": "Use kubectl to create a Kubernetes cluster. Use kubectl to create the deployment."
			}
		],
		"correct": "B",
		"explanation": "Use gcloud to create the Google Kubernetes Engine cluster, then use kubectl to submit and manage the Kubernetes Deployment. Google Cloud documentation identifies gcloud container clusters create-auto for cluster creation and kubectl as the Kubernetes command-line interface for creating Deployments.",
		"learnMore": [{
			"title": "Deploy an app to a GKE cluster",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/deploy-app-cluster"
		}]
	},
	{
		"id": 247,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/247-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "JencoMart’s application migration to Google Cloud Platform (GCP) is moving too slowly. The infrastructure is shown in the diagram. You want to maximize throughput.\n\nWhat are three possible bottlenecks?",
		"choices": [
			{
				"key": "A",
				"text": "A single VPN tunnel, which limits throughput"
			},
			{
				"key": "B",
				"text": "A tier of Google Cloud Storage that is not suited for this task"
			},
			{
				"key": "C",
				"text": "A copy command that is not suited to operate over long distances"
			},
			{
				"key": "D",
				"text": "Fewer virtual machines (VMs) in GCP than on-premises machines"
			},
			{
				"key": "E",
				"text": "A separate storage layer outside the VMs, which is not suited for this task"
			},
			{
				"key": "F",
				"text": "Complicated internet connectivity between the on-premises infrastructure and GCP"
			}
		],
		"correct": "ACE",
		"explanation": "A single Cloud VPN tunnel has a finite bandwidth limit, so it can cap aggregate transfer throughput. A copy operation that does not use parallelism can perform poorly across a high-latency, long-distance connection; parallel composite uploads are available to improve throughput for large Cloud Storage uploads. Routing migration data through a separate storage layer outside the VMs adds an extra write/read transfer stage, which can become an end-to-end throughput constraint.",
		"learnMore": [{
			"title": "Cloud VPN overview",
			"url": "https://cloud.google.com/network-connectivity/docs/vpn/concepts/overview"
		}, {
			"title": "Parallel composite uploads",
			"url": "https://cloud.google.com/storage/docs/parallel-composite-uploads"
		}]
	},
	{
		"id": 248,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/248-ensuring-solution-and-operations-excellence",
		"stem": "You created a Cloud Monitoring dashboard for your development environment to view real-time application metrics. The Ops team needs a similar dashboard to monitor the production environment. You want to minimize the time and effort required to help the Ops team with their dashboard request. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Export your dashboard to a JSON file and share it with the Ops team."
			},
			{
				"key": "B",
				"text": "Grant viewer permission to the Ops team in your project so they can recreate the charts in their dashboard from the console."
			},
			{
				"key": "C",
				"text": "Create a shared document and list every step you performed to create the dashboard. The Ops team can use the document to build their own dashboard."
			},
			{
				"key": "D",
				"text": "Share your dashboard and send the shared dashboard URL to the Ops team."
			}
		],
		"correct": "A",
		"explanation": "A Cloud Monitoring custom dashboard can be saved as a JSON-formatted template and installed in another Google Cloud project. The template carries the dashboard configuration, not its time-series data, allowing the Ops team to create an equivalent production dashboard without manually rebuilding its charts.",
		"learnMore": [{
			"title": "Create and manage custom dashboards",
			"url": "https://cloud.google.com/monitoring/charts/dashboards"
		}]
	},
	{
		"id": 249,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/249-ensuring-solution-and-operations-excellence",
		"stem": "You manage several internal applications deployed on Compute Engine. Business users report that an application has become very slow during the last few days. You want to identify the root cause so that you can resolve the issue. What should you do first?",
		"choices": [
			{
				"key": "A",
				"text": "Inspect the logs and metrics from the instances in Cloud Logging and Cloud Monitoring."
			},
			{
				"key": "B",
				"text": "Change the Compute Engine Instances behind the application to a machine type with more CPU and memory."
			},
			{
				"key": "C",
				"text": "Restore a backup of the application database from a time before the application became slow."
			},
			{
				"key": "D",
				"text": "Deploy the applications on a managed instance group with autoscaling enabled. Add a load balancer in front of the managed instance group, and have the users connect to the IP of the load balancer."
			}
		],
		"correct": "A",
		"explanation": "Cloud Logging and Cloud Monitoring provide the diagnostic evidence needed to identify whether the slowdown is caused by application errors or resource constraints such as CPU, memory, disk, or network utilization. Compute Engine guidance recommends reviewing performance metrics to diagnose performance issues; scaling resources is warranted only when the metrics show sustained resource pressure.",
		"learnMore": [{
			"title": "Troubleshooting compute instance performance issues",
			"url": "https://docs.cloud.google.com/compute/docs/troubleshooting/troubleshooting-performance"
		}]
	},
	{
		"id": 250,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/250-ensuring-solution-and-operations-excellence",
		"stem": "A customer wants to perform resilience testing on their authentication layer. It consists of a regional managed instance group that serves a public REST API and reads from and writes to a Cloud SQL instance.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Engage with a security company to run web scrapers that look your for users' authentication data om malicious websites and notify you if any is found."
			},
			{
				"key": "B",
				"text": "Deploy intrusion detection software to your virtual machines to detect and log unauthorized access."
			},
			{
				"key": "C",
				"text": "Schedule a disaster simulation exercise during which you can shut off all VMs in a zone to see how your application behaves."
			},
			{
				"key": "D",
				"text": "Configure a read replica for your Cloud SQL instance in a different zone than the master, and then manually trigger a failover while monitoring KPIs for our REST API."
			}
		],
		"correct": "C",
		"explanation": "A zonal-failure simulation validates that a regional managed instance group can continue serving the REST API from its remaining zones when all VMs in one zone become unavailable. Cloud SQL read replicas do not provide primary-instance failover; manual failover is for a high-availability primary instance and its standby.",
		"learnMore": [{
			"title": "Cloud SQL replication overview",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/replication"
		}, {
			"title": "Cloud SQL failover API method",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/admin-api/rest/v1/instances/failover"
		}]
	},
	{
		"id": 251,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/251-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Refer to the TerramEarth case study. TerramEarth has approximately 1 petabyte (PB) of vehicle-testing data in a private data center. You need to transfer the data to Cloud Storage for the machine learning team. A 1-Gbps interconnect link is currently available. The machine learning team needs to begin using the data within a month. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Request Transfer Appliances from Google Cloud, export the data to appliances, and return the appliances to Google Cloud."
			},
			{
				"key": "B",
				"text": "Configure the Storage Transfer service from Google Cloud to send the data from your data center to Cloud Storage."
			},
			{
				"key": "C",
				"text": "Make sure there are no other users consuming the 1Gbps link, and use multi-thread transfer to upload the data to Cloud Storage."
			},
			{
				"key": "D",
				"text": "Export files to an encrypted USB device, send the device to Google Cloud, and request an import of the data to Cloud Storage."
			}
		],
		"correct": "A",
		"explanation": "A 1-Gbps connection cannot transfer 1 PB within one month; its theoretical transfer time is about 93 days before accounting for protocol overhead or other use. Transfer Appliance is intended for large on-premises migrations when a network upload would take more than a week, and multiple appliances can scale the transfer. Data is copied locally to the appliances and the appliances are returned to Google for ingestion into Cloud Storage.",
		"learnMore": [{
			"title": "Transfer Appliance overview",
			"url": "https://docs.cloud.google.com/transfer-appliance/docs/4.0/overview"
		}, {
			"title": "Storage Transfer Service transfer options",
			"url": "https://docs.cloud.google.com/storage-transfer/docs/transfer-options"
		}]
	},
	{
		"id": 252,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/252-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "You are designing a centralized, automated infrastructure-deployment process for your organization with Terraform and Cloud Build. The security team forbids using long-lived, static service account keys in any CI/CD pipeline. In addition, although developers can propose infrastructure changes for peer review, they must not be permitted to directly apply changes in the production project.\n\nYou need to design a secure, automated workflow for applying Terraform changes that satisfies the security team's requirements and provides appropriate governance. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure the Cloud Build pipeline to use service account impersonation. Set up a trigger that automatically runs terraform apply when a pull request is merged."
			},
			{
				"key": "B",
				"text": "Use service account impersonation in Cloud Build. Configure the pipeline to run terraform plan on pull requests, and require manual approval before running terraform apply."
			},
			{
				"key": "C",
				"text": "Configure the pipeline to only run terraform plan. After a pull request is approved, have an authorized developer run terraform apply from a secured workstation."
			},
			{
				"key": "D",
				"text": "Create a privileged service account and store its JSON key in Secret Manager. Configure the Cloud Build pipeline to fetch this key during execution to authenticate Terraform."
			}
		],
		"correct": "B",
		"explanation": "Service account impersonation supplies short-lived credentials and avoids generating or distributing long-lived service account keys. A pull-request Terraform plan enables review before changes are made, while Cloud Build manual approval gates a pending build so only a principal with approval permission can allow the Terraform apply stage to run. This keeps production apply authority in the controlled pipeline rather than with developers.",
		"learnMore": [{
			"title": "Authentication for Terraform",
			"url": "https://docs.cloud.google.com/docs/terraform/authentication"
		}, {
			"title": "Gate builds on approval",
			"url": "https://docs.cloud.google.com/build/docs/securing-builds/gate-builds-on-approval"
		}]
	},
	{
		"id": 253,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/253-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are preparing to migrate your on-premises compute and SAP workloads to Google Cloud. You want to use Google-recommended practices to rapidly create a cost estimate for operating these workloads in Google Cloud. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Leverage Cloud Asset Inventory to gather data and generate a cost estimate."
			},
			{
				"key": "B",
				"text": "Use the Google Cloud pricing calculator, and input the estimated resource to generate a cost estimate."
			},
			{
				"key": "C",
				"text": "Engage with a Google Cloud partner to perform a comprehensive assessment and provide a customized cost estimate."
			},
			{
				"key": "D",
				"text": "Gather data about your current environment, and leverage Google Cloud Migration Center to generate a cost estimate."
			}
		],
		"correct": "D",
		"explanation": "Google Cloud Migration Center generates rapid cost estimates based on data from the current environment and applies default assumptions for optimized configurations based on Google Cloud best practices. It includes calculators for both on-premises infrastructure and SAP workloads.",
		"learnMore": [{
			"title": "Cost estimation overview | Migration Center | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/migration-center/docs/estimate/overview?authuser=0"
		}, {
			"title": "Start a cost estimation | Migration Center | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/migration-center/docs/estimate/start-estimation"
		}]
	},
	{
		"id": 254,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/254-designing-and-planning-a-cloud-solution-architecture",
		"stem": "The current Dress4Win system architecture has high latency for some customers because it is hosted in one data center.\n\nDuring a future evaluation and while optimizing cloud performance, Dresss4Win wants to distribute its system architecture across multiple locations on Google Cloud Platform.\n\nWhich approach should it use?",
		"choices": [
			{
				"key": "A",
				"text": "Use regional managed instance groups and a global load balancer to increase performance because the regional managed instance group can grow instances in each region separately based on traffic."
			},
			{
				"key": "B",
				"text": "Use a global load balancer with a set of virtual machines that forward the requests to a closer group of virtual machines managed by your operations team."
			},
			{
				"key": "C",
				"text": "Use regional managed instance groups and a global load balancer to increase reliability by providing automatic failover between zones in different regions."
			},
			{
				"key": "D",
				"text": "Use a global load balancer with a set of virtual machines that forward the requests to a closer group of virtual machines as part of a separate managed instance groups."
			}
		],
		"correct": "A",
		"explanation": "Regional managed instance groups can run and scale application instances independently in multiple regions. A global external load balancer can route user traffic to the closest healthy backend with capacity, reducing latency for geographically distributed customers.",
		"learnMore": [{
			"title": "External Application Load Balancer overview",
			"url": "https://cloud.google.com/load-balancing/docs/https"
		}, {
			"title": "External Application Load Balancer performance best practices",
			"url": "https://cloud.google.com/load-balancing/docs/https/http-load-balancing-best-practices"
		}]
	},
	{
		"id": 255,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/255-designing-for-security-and-compliance",
		"stem": "JencoMart has chosen to migrate user-profile storage to Google Cloud Datastore and its application servers to Google Compute Engine (GCE). During the migration, the existing infrastructure will require access to Datastore to upload the data.\n\nWhich service-account key-management strategy should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": "Provision service account keys for the on-premises infrastructure and for the GCE virtual machines (VMs)"
			},
			{
				"key": "B",
				"text": "Authenticate the on-premises infrastructure with a user account and provision service account keys for the VMs"
			},
			{
				"key": "C",
				"text": "Provision service account keys for the on-premises infrastructure and use Google Cloud Platform (GCP) managed keys for the VMs"
			},
			{
				"key": "D",
				"text": "Deploy a custom authentication service on GCE/Google Kubernetes Engine (GKE) for the on-premises infrastructure and use GCP managed keys for the VMs"
			}
		],
		"correct": "C",
		"explanation": "Infrastructure running outside Google Cloud requires a service account credential to authenticate to Google Cloud APIs; in this set of options, that is a user-managed service account key. Applications on Compute Engine VMs should use an attached service account, whose credentials are generated with Google-managed keys rather than embedding exported private keys in the VM. Google recommends attached service accounts for VM workloads and documents that Compute Engine uses Google-owned and managed key pairs to generate short-lived service account credentials.",
		"learnMore": [{
			"title": "Service accounts | Compute Engine | Google Cloud Documentation",
			"url": "https://cloud.google.com/compute/docs/access/service-accounts"
		}, {
			"title": "Service account credentials | IAM | Google Cloud Documentation",
			"url": "https://cloud.google.com/iam/docs/service-account-creds"
		}]
	},
	{
		"id": 256,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/256-designing-for-security-and-compliance",
		"stem": "You work for a sports association whose members are aged 8 to 30. The association collects a large volume of health data, such as injuries sustained, and stores it in BigQuery. Current legislation requires this information to be deleted at the subject's request. You want to design a solution that can support such a request. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use a unique identifier for each individual. Upon a deletion request, delete all rows from BigQuery with this identifier."
			},
			{
				"key": "B",
				"text": "When ingesting new data in BigQuery, run the data through the Data Loss Prevention (DLP) API to identify any personal information. As part of the DLP scan, save the result to Data Catalog. Upon a deletion request, query Data Catalog to find the column with personal information."
			},
			{
				"key": "C",
				"text": "Create a BigQuery view over the table that contains all data. Upon a deletion request, exclude the rows that affect the subject's data from this view. Use this view instead of the source table for all analysis tasks."
			},
			{
				"key": "D",
				"text": "Use a unique identifier for each individual. Upon a deletion request, overwrite the column with the unique identifier with a salted SHA256 of its value."
			}
		],
		"correct": "A",
		"explanation": "A unique identifier provides a reliable way to find every row belonging to a particular subject. BigQuery DML supports deleting rows by using a DELETE statement with a WHERE condition, allowing the subject's health-data records to be removed. BigQuery DML statements",
		"learnMore": [{
			"title": "BigQuery DML statements in GoogleSQL",
			"url": "https://cloud.google.com/bigquery/docs/reference/standard-sql/dml-syntax"
		}]
	},
	{
		"id": 257,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/257-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "An operations team currently has 10 TB of data stored in an object storage service provided by a third party. They need to transfer this data to a Cloud Storage bucket as quickly as possible while following Google-recommended practices. They also want to minimize the migration cost. Which approach should they use?",
		"choices": [
			{
				"key": "A",
				"text": "Use the gsutil mv command to move the data."
			},
			{
				"key": "B",
				"text": "Use the Storage Transfer Service to move the data."
			},
			{
				"key": "C",
				"text": "Download the data to a Transfer Appliance, and ship it to Google."
			},
			{
				"key": "D",
				"text": "Download the data to the on-premises data center, and upload it to the Cloud Storage bucket."
			}
		],
		"correct": "B",
		"explanation": "Storage Transfer Service is Google Cloud’s recommended service for moving data from another cloud storage provider to Cloud Storage. It is designed for large-scale transfers, including data sets larger than 1 TiB, and performs supported cloud-provider-to-Cloud-Storage transfers as a managed service without routing the data through on-premises infrastructure or a Transfer Appliance.",
		"learnMore": [{
			"title": "Data transfer options | Storage Transfer Service",
			"url": "https://docs.cloud.google.com/storage-transfer/docs/transfer-options"
		}, {
			"title": "Storage Transfer Service overview",
			"url": "https://docs.cloud.google.com/storage-transfer/docs/overview"
		}]
	},
	{
		"id": 258,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/258-designing-for-security-and-compliance",
		"stem": "For this item, refer to the Dress4Win case study.\n\nTo remain legally compliant during an audit, Dress4Win must be able to obtain insight into all administrative actions that change the configuration or metadata of resources on Google Cloud.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Stackdriver Trace to create a Trace list analysis."
			},
			{
				"key": "B",
				"text": "Use Stackdriver Monitoring to create a dashboard on the project's activity."
			},
			{
				"key": "C",
				"text": "Enable Cloud Identity-Aware Proxy in all projects, and add the group of Administrators as a member."
			},
			{
				"key": "D",
				"text": "Use the Activity page in the GCP Console and Stackdriver Logging to provide the required insight."
			}
		],
		"correct": "D",
		"explanation": "Google Cloud Admin Activity audit logs record user-driven API calls and other actions that modify resource configuration or metadata. These logs are always written and can be reviewed through the Google Cloud console’s activity/logging interfaces, providing the administrative audit trail required for compliance.",
		"learnMore": [{
			"title": "Cloud Audit Logs overview",
			"url": "https://docs.cloud.google.com/logging/docs/audit?hl=en"
		}]
	},
	{
		"id": 259,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/259-designing-for-security-and-compliance",
		"stem": "For this question, refer to the EHR Healthcare case study. Previously, configuration errors assigned public IP addresses to backend servers that should not have been Internet-accessible. You must ensure that no one can assign external IP addresses to backend Compute Engine instances and that external IP addresses can be configured only on frontend Compute Engine instances. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create an Organizational Policy with a constraint to allow external IP addresses only on the frontend Compute Engine instances."
			},
			{
				"key": "B",
				"text": "Revoke the compute.networkAdmin role from all users in the project with front end instances."
			},
			{
				"key": "C",
				"text": "Create an Identity and Access Management (IAM) policy that maps the IT staff to the compute.networkAdmin role for the organization."
			},
			{
				"key": "D",
				"text": "Create a custom Identity and Access Management (IAM) role named GCE_FRONTEND with the compute.addresses.create permission."
			}
		],
		"correct": "A",
		"explanation": "An Organization Policy using the constraints/compute.vmExternalIpAccess constraint can allowlist the frontend Compute Engine instances that may use external IP addresses. Once enforced, instances not explicitly listed are prohibited from receiving either ephemeral or static external IP addresses, which prevents backend instances from being exposed to the Internet.",
		"learnMore": [{
			"title": "Restrict external IP addresses to specific instances",
			"url": "https://cloud.google.com/compute/docs/ip-addresses/configure-static-external-ip-address"
		}]
	},
	{
		"id": 260,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/260-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are setting up the cloud network architecture for a newly created Google Cloud project that will host applications on Compute Engine. Compute Engine virtual machine instances will be created in two separate subnets (sub-a and sub-b) in one region:\n\nInstances in sub-a will have public IP addresses.\n\nInstances in sub-b will have private IP addresses only.\n\nTo download updated packages, the instances must connect to a public repository outside Google Cloud boundaries. You need to enable sub-b to access the external repository. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Enable Private Google Access on sub-b."
			},
			{
				"key": "B",
				"text": "Configure Cloud NAT and select sub-b in the NAT mapping section."
			},
			{
				"key": "C",
				"text": "Configure a bastion host instance in sub-a to connect to instances in sub-b."
			},
			{
				"key": "D",
				"text": "Enable Identity-Aware Proxy for TCP forwarding for instances in sub-b."
			}
		],
		"correct": "B",
		"explanation": "Public Cloud NAT lets Compute Engine VMs without external IP addresses initiate outbound connections to internet destinations while receiving only response traffic for those established connections. Configuring the NAT gateway to apply to sub-b provides the required package-repository access without assigning public IP addresses to its instances.",
		"learnMore": [{
			"title": "Cloud NAT overview",
			"url": "https://docs.cloud.google.com/nat/docs/overview"
		}, {
			"title": "Cloud NAT IP addresses and ports",
			"url": "https://docs.cloud.google.com/nat/docs/ports-and-addresses?hl=en"
		}]
	},
	{
		"id": 261,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/261-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You use Cloud SQL as the database backend for a large CRM deployment. As usage grows, you need to scale while ensuring that storage does not run out, CPU utilization stays at 75%, and replication lag remains below 60 seconds. What steps should you take to meet these requirements?",
		"choices": [
			{
				"key": "A",
				"text": "Enable automatic storage increase for the instance. 2. Create a Cloud Monitoring alert when CPU usage exceeds 75%, and change the instance type to reduce CPU usage. 3. Create a Cloud Monitoring alert for replication lag, and shard the database to reduce replication time."
			},
			{
				"key": "B",
				"text": "Enable automatic storage increase for the instance. 2. Change the instance type to a 32-core machine type to keep CPU usage below 75%. 3. Create a Cloud Monitoring alert for replication lag, and deploy memcache to reduce load on the primary instance."
			},
			{
				"key": "C",
				"text": "Create a Cloud Monitoring alert when storage exceeds 75%, and increase the available storage on the instance to create more space. 2. Deploy memcached to reduce CPU load. 3. Change the instance type to a 32-core machine type to reduce replication lag."
			},
			{
				"key": "D",
				"text": "Create a Cloud Monitoring alert when storage exceeds 75%, and increase the available storage on the instance to create more space. 2. Deploy memcached to reduce CPU load. 3. Create a Cloud Monitoring alert for replication lag, and change the instance type to a 32-core machine type to reduce replication lag."
			}
		],
		"correct": "B",
		"explanation": "Cloud SQL automatic storage increase adds capacity when available storage falls below its threshold, helping prevent an instance from running out of disk space. Increasing the machine type to 32 cores provides additional CPU capacity to keep utilization below the target. Monitoring replication lag with an alert and using a cache to reduce load on the primary database helps keep replicas from falling behind.",
		"learnMore": [{
			"title": "Cloud SQL instance settings",
			"url": "https://docs.cloud.google.com/sql/docs/postgres/instance-settings"
		}, {
			"title": "Cloud SQL for MySQL replication lag",
			"url": "https://docs.cloud.google.com/sql/docs/mysql/replication/replication-lag"
		}]
	},
	{
		"id": 262,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/262-managing-implementation",
		"stem": "Your company runs an application as a Deployment in a Google Kubernetes Engine (GKE) cluster. You maintain separate clusters for development, staging, and production. You discovered that the team can deploy a Docker image to the production cluster without first testing that deployment in development and then staging. You want to preserve the team’s autonomy while preventing this. You need a Google Cloud solution that can be implemented quickly with minimal effort. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure a Kubernetes lifecycle hook to prevent the container from starting if it is not approved for usage in the given environment."
			},
			{
				"key": "B",
				"text": "Implement a corporate policy to prevent teams from deploying Docker images to an environment unless the Docker image was tested in an earlier environment."
			},
			{
				"key": "C",
				"text": "Configure binary authorization policies for the development, staging, and production clusters. Create attestations as part of the continuous integration pipeline."
			},
			{
				"key": "D",
				"text": "Create a Kubernetes admissions controller to prevent the container from starting if it is not approved for usage in the given environment."
			}
		],
		"correct": "C",
		"explanation": "Binary Authorization enforces deploy-time policies for container images on GKE. Policies can require trusted attestations, and the CI pipeline can create those attestations after the required development and staging checks. A production policy can therefore block an image unless it carries the required verifiable approval evidence, without building and operating a custom Kubernetes admission controller.",
		"learnMore": [{
			"title": "Attestations overview | Binary Authorization",
			"url": "https://cloud.google.com/binary-authorization/docs/attestations"
		}, {
			"title": "Binary Authorization concepts",
			"url": "https://cloud.google.com/binary-authorization/docs/key-concepts"
		}]
	},
	{
		"id": 263,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/263-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company has completed a successful migration to the cloud and wants to analyze its data stream to optimize operations. It has no existing code for this analysis, so it is evaluating all available options. The options include a combination of batch and stream processing, because it runs some hourly jobs while processing some data live as it arrives.\n\nWhich technology should it use?",
		"choices": [
			{
				"key": "A",
				"text": "Managed Service for Apache Spark"
			},
			{
				"key": "B",
				"text": "Google Cloud Dataflow"
			},
			{
				"key": "C",
				"text": "Google Kubernetes Engine with Bigtable"
			},
			{
				"key": "D",
				"text": "Google Compute Engine with Google BigQuery"
			}
		],
		"correct": "B",
		"explanation": "Google Cloud Dataflow is a fully managed service for unified batch and stream data processing at scale. It supports both scheduled batch pipelines and continuously processed live data through the Apache Beam programming model.",
		"learnMore": [{
			"title": "Dataflow overview",
			"url": "https://docs.cloud.google.com/dataflow/docs/overview"
		}, {
			"title": "Dataflow: streaming analytics",
			"url": "https://cloud.google.com/products/dataflow"
		}]
	},
	{
		"id": 264,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/264-designing-for-security-and-compliance",
		"stem": "For this question, refer to the KnightMotives Automotive case study. KnightMotives management wants to upskill its engineering teams. They want every team to experiment with one specific technology at a time in a sandbox environment on Google Cloud. KnightMotives management also wants to ensure that no experimental projects enter production or create shadow IT. They want you to design a solution that supports these training objectives and adheres to Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a request form where engineers can request a sandbox environment for a specific technology. Automate the creation of a project with only the relevant APIs enabled and lower the default API quota. Grant IAM roles related to this scope to the requesting team. Ensure the project is automatically deleted after a predefined amount of time."
			},
			{
				"key": "B",
				"text": "Create a request form where engineers can request a sandbox environment and automate the creation of a project in which the requesting engineer obtains full permissions. Within the details of the request form, highlight the expectation of keeping costs under control and the scope limited to the requested services."
			},
			{
				"key": "C",
				"text": "Create a separate billing account for all sandbox projects. Grant all engineers the role of Billing Account User on this billing account. Create a folder called Sandboxes in the Organization's Resource Manager. Grant all users the Project Creator role on this folder."
			},
			{
				"key": "D",
				"text": "Create a secondary Google Cloud organization which is to be used for R&D, separate from the production organization. Create a folder for each team under this organization. Create a project for each team member in the relevant folder. Grant each team member full access to their dedicated project. Grant each team manager the permission of Security Admin on the respective folder. Have them enable the relevant APIs in each team member's project."
			}
		],
		"correct": "A",
		"explanation": "Google Cloud projects provide isolated trust boundaries and are the level at which APIs are enabled, IAM permissions are granted, and quotas are applied. A temporary, centrally automated project that enables only the requested APIs, grants only scope-appropriate roles, applies reduced quotas, and is deleted after a defined period enforces least privilege and limits both resource use and the lifetime of experimental workloads. This prevents sandbox experiments from persisting as unmanaged production-like projects.",
		"learnMore": [{
			"title": "Create projects | Resource Manager",
			"url": "https://cloud.google.com/resource-manager/docs/creating-managing-projects"
		}, {
			"title": "Cloud Quotas overview",
			"url": "https://cloud.google.com/docs/quotas/overview"
		}]
	},
	{
		"id": 265,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/265-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A large healthcare provider’s main electronic health record (EHR) application runs on Compute Engine instances and uses a Cloud SQL for PostgreSQL database, all in the us-west1 region.\n\nA new regulatory mandate requires implementation and documentation of a business continuity plan (BCP). The plan must ensure that the EHR application can be completely recovered and operating in another geographical region, with a recovery time objective (RTO) of two hours and a recovery point objective (RPO) of 15 minutes.\n\nYou need to design a disaster recovery strategy that fulfills these strict BCP requirements. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy active managed instance groups (MIGs) in both us-west1 and us-east1, fronted by a global external Application Load Balancer. For the database, use a cross-region read replica in us-east1, and rely on load balancer health checks to automatically fail over all traffic during an outage."
			},
			{
				"key": "B",
				"text": "Use Terraform to define the application’s compute infrastructure. During a disaster, configure the Cloud SQL database in us-west1 to use a cross-region read replica in us-east1, build the environment in us-east1, and promote the replica."
			},
			{
				"key": "C",
				"text": "Take daily snapshots of the Compute Engine disks and Cloud SQL database. Copy these snapshots to a Cloud Storage bucket in us-east1. During a disaster, manually restore the virtual machines (VMs) and database from the latest snapshots"
			},
			{
				"key": "D",
				"text": "Deploy a regional MIG in us-west1 for high availability, and rely on the Google Cloud SLA to ensure the region remains online."
			}
		],
		"correct": "B",
		"explanation": "A pre-established cross-region Cloud SQL read replica provides continuously replicated data in the secondary region and can be promoted to a writable primary during a regional outage. Defining the Compute Engine application infrastructure with Terraform enables the secondary environment to be recreated consistently within the two-hour recovery window. The replica’s replication lag must be monitored and kept within 15 minutes to meet the RPO. Google Cloud documents cross-region replicas and promotion as the Cloud SQL regional-disaster-recovery mechanism; backup/restore takes longer, and replica promotion is required before the secondary database can accept writes.",
		"learnMore": [{
			"title": "Promote replicas for regional migration or disaster recovery",
			"url": "https://cloud.google.com/sql/docs/postgres/replication/cross-region-replicas"
		}, {
			"title": "About disaster recovery in Cloud SQL for PostgreSQL",
			"url": "https://cloud.google.com/sql/docs/postgres/intro-to-cloud-sql-disaster-recovery"
		}]
	},
	{
		"id": 266,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/266-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You are deploying a PHP App Engine Standard service that uses Cloud SQL as its backend. You want to minimize the number of database queries.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set the memcache service level to dedicated. Create a key from the hash of the query, and return database values from memcache before issuing a query to Cloud SQL."
			},
			{
				"key": "B",
				"text": "Set the memcache service level to dedicated. Create a cron task that runs every minute to populate the cache with keys containing query results."
			},
			{
				"key": "C",
				"text": "Set the memcache service level to shared. Create a cron task that runs every minute to save all expected queries to a key called ג€cached_queriesג€."
			},
			{
				"key": "D",
				"text": "Set the memcache service level to shared. Create a key called ג€cached_queriesג€, and return database values from the key before using a query to Cloud SQL."
			}
		],
		"correct": "A",
		"explanation": "A cache-aside implementation uses a distinct key, such as a hash of the query, to look up a cached result before accessing Cloud SQL. A cache hit avoids the database query; on a cache miss, the application can query Cloud SQL and cache the result for later requests. Dedicated memcache provides cache capacity exclusively assigned to the application, while shared memcache is best-effort.",
		"learnMore": [{
			"title": "Memcache Examples — App Engine standard environment",
			"url": "https://docs.cloud.google.com/appengine/docs/standard/services/memcache/examples?hl=en"
		}, {
			"title": "Using Memcache — App Engine standard environment",
			"url": "https://docs.cloud.google.com/appengine/docs/standard/services/memcache/using"
		}]
	},
	{
		"id": 267,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/267-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You must choose a storage system for click data from your company’s large portfolio of websites. The data is streamed by a custom website-analytics package at a typical rate of 6,000 clicks per minute, with bursts reaching 8,500 clicks per second. It must be retained for later analysis by the data science and user-experience teams.\n\nWhich storage infrastructure should you select?",
		"choices": [
			{
				"key": "A",
				"text": "Google Cloud SQL"
			},
			{
				"key": "B",
				"text": "Google Cloud Bigtable"
			},
			{
				"key": "C",
				"text": "Google Cloud Storage"
			},
			{
				"key": "D",
				"text": "Firestore in Datastore mode"
			}
		],
		"correct": "B",
		"explanation": "Google Cloud Bigtable provides horizontally scalable, low-latency, high-throughput storage for large single-keyed datasets. It is explicitly suited to clickstream workloads and stream-processing or analytics use cases, making it appropriate for sustained ingestion with very high write bursts and subsequent analysis.",
		"learnMore": [{
			"title": "Bigtable overview",
			"url": "https://docs.cloud.google.com/bigtable/docs/overview?authuser=0"
		}, {
			"title": "Bigtable product overview",
			"url": "https://cloud.google.com/bigtable"
		}]
	},
	{
		"id": 268,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/268-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "You are using Cloud Shell and must install a custom utility to use in a few weeks. Where can you store the file so that it is on the default execution path and persists between sessions?",
		"choices": [
			{
				"key": "A",
				"text": "~/bin"
			},
			{
				"key": "B",
				"text": "Cloud Storage"
			},
			{
				"key": "C",
				"text": "/google/scripts"
			},
			{
				"key": "D",
				"text": "/usr/local/bin"
			}
		],
		"correct": "A",
		"explanation": "Cloud Shell provides persistent storage mounted at $HOME, and files in that home directory survive across sessions. The ~/bin directory is a user-level executable location in the login PATH, allowing an executable stored there to be invoked directly while remaining persistent. Directories such as /usr/local/bin are on the ephemeral Cloud Shell instance filesystem and are not retained after the instance is replaced.",
		"learnMore": [{
			"title": "Configure Cloud Shell",
			"url": "https://cloud.google.com/shell/docs/configuring-cloud-shell"
		}, {
			"title": "How Cloud Shell works",
			"url": "https://cloud.google.com/shell/docs/how-cloud-shell-works"
		}]
	},
	{
		"id": 269,
		"status": "Retired",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/269-managing-implementation",
		"stem": "Refer to the TerramEarth case study for this question. You must implement a reliable, scalable GCP data-warehouse solution for your company, TerramEarth.\n\nConsidering the TerramEarth business and technical requirements, what should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Replace the existing data warehouse with BigQuery. Use table partitioning."
			},
			{
				"key": "B",
				"text": "Replace the existing data warehouse with a Compute Engine instance with 96 CPUs."
			},
			{
				"key": "C",
				"text": "Replace the existing data warehouse with BigQuery. Use federated data sources."
			},
			{
				"key": "D",
				"text": "Replace the existing data warehouse with a Compute Engine instance with 96 CPUs. Add an additional Compute Engine preemptible instance with 32 CPUs."
			}
		],
		"correct": "A",
		"explanation": "BigQuery is a managed, serverless data warehouse designed for scalable analytics. Partitioned BigQuery tables divide large datasets into partitions; queries that filter on the partitioning column can prune irrelevant partitions, which improves performance and reduces the amount of data processed and associated query cost.",
		"learnMore": [{
			"title": "Introduction to partitioned tables | BigQuery | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/bigquery/docs/partitioned-tables?hl=en"
		}, {
			"title": "Query partitioned tables | BigQuery | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables?hl=en"
		}]
	},
	{
		"id": 270,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/270-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Refer to the Helicopter Racing League (HRL) case study. HRL wants to improve the prediction accuracy of its ML prediction models. They want to use Google's AI Platform so that HRL can understand and interpret the predictions. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Explainable AI."
			},
			{
				"key": "B",
				"text": "Use Vision AI."
			},
			{
				"key": "C",
				"text": "Use Google Cloud's operations suite."
			},
			{
				"key": "D",
				"text": "Use Jupyter Notebooks."
			}
		],
		"correct": "A",
		"explanation": "Explainable AI supplies feature-based and example-based explanations for model inferences, showing how inputs contribute to predictions. These insights help users interpret model decisions and identify ways to improve model behavior and prediction quality.",
		"learnMore": [{
			"title": "Introduction to Vertex Explainable AI",
			"url": "https://cloud.google.com/vertex-ai/docs/explainable-ai/overview"
		}]
	},
	{
		"id": 271,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/271-ensuring-solution-and-operations-excellence",
		"stem": "Your organization plans to migrate applications to Kubernetes and use managed cloud services to deploy them. Your team is new to Kubernetes and wants to onboard engineers quickly. You want to minimize operational overhead so the engineering team can focus on developing consumer requirements rather than maintaining infrastructure. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Package your application into a Docker image, and deploy it to Kubernetes on Compute Engine."
			},
			{
				"key": "B",
				"text": "Leverage Cloud Build to create a container image, and deploy it automatically to Kubernetes on Compute Engine."
			},
			{
				"key": "C",
				"text": "Assess application and dependencies for containerization Develop a migration strategy for deployment to GKE in Standard mode."
			},
			{
				"key": "D",
				"text": "Assess application and dependencies for containerization. Develop a migration strategy for deployment to GKE in Autopilot mode."
			}
		],
		"correct": "D",
		"explanation": "GKE Autopilot manages the underlying nodes, scaling, security, and much of the infrastructure configuration, reducing platform-administration work so engineers can focus on applications. Assessing each application and its dependencies for containerization before developing a migration strategy ensures the workloads are suitable for this managed Kubernetes deployment model.",
		"learnMore": [{
			"title": "GKE Autopilot overview",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-overview"
		}, {
			"title": "GKE overview",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/kubernetes-engine-overview"
		}]
	},
	{
		"id": 272,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/272-designing-for-security-and-compliance",
		"stem": "You are deploying an application on App Engine that must integrate with an on-premises database. For security reasons, the on-premises database must not be reachable through the public internet. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy your application on App Engine standard environment and use App Engine firewall rules to limit access to the open on-premises database."
			},
			{
				"key": "B",
				"text": "Deploy your application on App Engine standard environment and use Cloud VPN to limit access to the on-premises database."
			},
			{
				"key": "C",
				"text": "Deploy your application on App Engine flexible environment and use App Engine firewall rules to limit access to the on-premises database."
			},
			{
				"key": "D",
				"text": "Deploy your application on App Engine flexible environment and use Cloud VPN to limit access to the on-premises database."
			}
		],
		"correct": "D",
		"explanation": "Cloud VPN provides private connectivity between the Google Cloud VPC network and the on-premises network, allowing the application to reach the database by its internal IP address without exposing the database to the public internet. App Engine flexible environment instances use the Compute Engine networking model, enabling this VPC-based connectivity.",
		"learnMore": [{
			"title": "Understanding data and file storage — App Engine flexible environment",
			"url": "https://docs.cloud.google.com/appengine/docs/flexible/storage-options"
		}, {
			"title": "App Engine flexible environment app.yaml reference",
			"url": "https://cloud.google.com/appengine/docs/flexible/reference/app-yaml"
		}]
	},
	{
		"id": 273,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/273-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You use a single Cloud SQL instance to serve your application from a particular zone. You want to add high availability. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a read replica instance in a different region"
			},
			{
				"key": "B",
				"text": "Configure high availability with a standby instance in a different region"
			},
			{
				"key": "C",
				"text": "Create a read replica instance in the same region, but in a different zone"
			},
			{
				"key": "D",
				"text": "Configure high availability with a standby instance in the same region, but in a different zone"
			}
		],
		"correct": "D",
		"explanation": "Cloud SQL high availability uses a primary instance and a synchronized standby instance in different zones within the same region. If the primary instance or its zone fails, Cloud SQL fails over to the standby automatically. Read replicas do not provide automatic failover, and cross-region replicas address regional disaster recovery rather than zonal high availability.",
		"learnMore": [{
			"title": "Availability in Cloud SQL",
			"url": "https://docs.cloud.google.com/sql/docs/availability"
		}, {
			"title": "Cloud SQL key terms",
			"url": "https://docs.cloud.google.com/sql/docs/key-terms"
		}]
	},
	{
		"id": 274,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/274-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "You discovered an error in your App Engine application that is due to missing Firestore in Datastore mode indexes. You created a YAML file containing the necessary indexes and want to deploy the new indexes to Firestore in Datastore mode. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Point gcloud datastore create-indexes to your configuration file"
			},
			{
				"key": "B",
				"text": "Upload the configuration file to App Engine's default Cloud Storage bucket, and have App Engine detect the new indexes"
			},
			{
				"key": "C",
				"text": "In the GCP Console, use Datastore Admin to delete the current indexes and upload the new configuration file"
			},
			{
				"key": "D",
				"text": "Create an HTTP request to the built-in python module to send the index configuration file to your application"
			}
		],
		"correct": "A",
		"explanation": "Composite Firestore in Datastore mode indexes are deployed from the local index configuration file by using the gcloud Datastore index-creation command. In current gcloud syntax, this is gcloud datastore indexes create INDEX_FILE; the older command form in the option is the equivalent intended action.",
		"learnMore": [{
			"title": "gcloud datastore indexes create",
			"url": "https://cloud.google.com/sdk/gcloud/reference/datastore/indexes/create"
		}, {
			"title": "Firestore in Datastore mode indexes",
			"url": "https://cloud.google.com/datastore/docs/concepts/indexes"
		}]
	},
	{
		"id": 275,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/275-designing-and-planning-a-cloud-solution-architecture",
		"stem": "For this item, refer to the KnightMotives Automotive case study. As part of developing fully autonomous driving vehicles, KnightMotives wants to analyze all vehicle-sensor data captured during test drives. This analysis will allow KnightMotives to improve its software using insights from the data.\n\nDifferent event types, including parking, overtaking, and navigating, must be analyzed. Each test vehicle and event type has an ID.\n\nDifferent sensor categories, including cameras, radars, and ultrasonic beams, must also be analyzed. During every autonomously initiated event, data from multiple sensors will be captured and sent to Google Cloud, where it will be stored in Bigtable.\n\nDuring analysis, you need to retrieve all sensor data for occurrences of the same event type, for a particular vehicle, within a specified time interval. You need to design a Bigtable schema optimized for read performance. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use the sensor category, event ID, and timestamp (in that order) as the row key. Create a column family for each individual sensor and a column qualifier for each vehicle."
			},
			{
				"key": "B",
				"text": "Use the timestamp, vehicle ID, and event ID (in that order) as the row key. Create a column family per sensor category, and use a column qualifier for each individual sensor within its respective category."
			},
			{
				"key": "C",
				"text": "Use the vehicle ID, event ID, and timestamp (in that order) as the row key. Create a column family per sensor category, and use a column qualifier for each individual sensor within its respective category."
			},
			{
				"key": "D",
				"text": "Use the vehicle ID and event ID (in that order) as the row key. Create a column family per sensor category, and use a column qualifier for each individual sensor within its respective category. Utilize the timestamped versions of a cell to distinguish between different moments in time of similar events."
			}
		],
		"correct": "C",
		"explanation": "Bigtable sorts row keys lexicographically. A row key ordered as vehicle ID, event ID, and timestamp places all records for a vehicle-event pair in one contiguous range and permits an efficient timestamp-bounded scan. Sensor categories are appropriate column families, and individual sensors within a category are appropriate column qualifiers. A timestamp should not be the leading key component for this access pattern.",
		"learnMore": [{
			"title": "Schema design best practices | Bigtable",
			"url": "https://docs.cloud.google.com/bigtable/docs/schema-design?hl=en"
		}, {
			"title": "Schema design for time series data | Bigtable",
			"url": "https://docs.cloud.google.com/bigtable/docs/schema-design-time-series"
		}]
	},
	{
		"id": 276,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/276-designing-for-security-and-compliance",
		"stem": "Your company uses BigQuery as its enterprise data warehouse. Data is distributed across several Google Cloud projects. All BigQuery queries must be billed to one project. You want to ensure that no query costs are incurred by the projects containing the data. Users must be able to query the datasets but not modify them.\n\nHow should you configure user access roles?",
		"choices": [
			{
				"key": "A",
				"text": "Add all users to a group. Grant the group the role of BigQuery user on the billing project and BigQuery dataViewer on the projects that contain the data."
			},
			{
				"key": "B",
				"text": "Add all users to a group. Grant the group the roles of BigQuery dataViewer on the billing project and BigQuery user on the projects that contain the data."
			},
			{
				"key": "C",
				"text": "Add all users to a group. Grant the group the roles of BigQuery jobUser on the billing project and BigQuery dataViewer on the projects that contain the data."
			},
			{
				"key": "D",
				"text": "Add all users to a group. Grant the group the roles of BigQuery dataViewer on the billing project and BigQuery jobUser on the projects that contain the data."
			}
		],
		"correct": "C",
		"explanation": "BigQuery requires bigquery.jobs.create on the project from which a query is run, irrespective of where the queried data resides. Granting BigQuery Job User on the centralized billing project causes query jobs, and therefore their charges, to be associated with that project. BigQuery Data Viewer on the data projects provides read/query access to the datasets without data-editing permissions.",
		"learnMore": [{
			"title": "Run a query | BigQuery | Google Cloud Documentation",
			"url": "https://cloud.google.com/bigquery/docs/running-queries"
		}, {
			"title": "BigQuery IAM roles and permissions | Google Cloud Documentation",
			"url": "https://cloud.google.com/bigquery/docs/access-control"
		}]
	},
	{
		"id": 277,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/277-designing-for-security-and-compliance",
		"stem": "You need to upload files from your on-premises environment to Cloud Storage. You want the files stored in Cloud Storage to be encrypted with customer-supplied encryption keys. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Supply the encryption key in a .boto configuration file. Use gsutil to upload the files."
			},
			{
				"key": "B",
				"text": "Supply the encryption key using gcloud config. Use gsutil to upload the files to that bucket."
			},
			{
				"key": "C",
				"text": "Use gsutil to upload the files, and use the flag --encryption-key to supply the encryption key."
			},
			{
				"key": "D",
				"text": "Use gsutil to create a bucket, and use the flag --encryption-key to supply the encryption key. Use gsutil to upload the files to that bucket."
			}
		],
		"correct": "A",
		"explanation": "For the legacy gsutil workflow, configure the customer-supplied encryption key in the .boto configuration file and upload the objects with gsutil. Customer-supplied encryption keys are applied to individual objects, not configured as a bucket default.",
		"learnMore": [{
			"title": "Boto configuration file | Cloud Storage",
			"url": "https://cloud.google.com/storage/docs/boto-gsutil"
		}, {
			"title": "Customer-supplied encryption keys | Cloud Storage",
			"url": "https://cloud.google.com/storage/docs/encryption/customer-supplied-keys"
		}]
	},
	{
		"id": 278,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/278-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company uses Salesforce for customer relationship management (CRM), ServiceNow for IT service management, and a Cloud SQL database for storing customer transaction data.\n\nYou must seamlessly connect, map, and transform data across these systems to maintain data consistency and support real-time reporting. You want to follow Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Leverage Workflows to connect the services and transform the data."
			},
			{
				"key": "B",
				"text": "Leverage Application Integration to connect the services and transform the data."
			},
			{
				"key": "C",
				"text": "Leverage Pub/Sub and BigQuery to connect the services and transform the data."
			},
			{
				"key": "D",
				"text": "Leverage Pub/Sub and Datastream to connect the services and transform the data."
			}
		],
		"correct": "B",
		"explanation": "Application Integration is Google Cloud’s recommended service for integrating business systems with differing data structures, including Salesforce, ServiceNow, and Cloud SQL. Its connectors and data-mapping and transformation capabilities support consistent data exchange and event-driven integrations across those systems.",
		"learnMore": [{
			"title": "Choose Application Integration or Workflows",
			"url": "https://docs.cloud.google.com/application-integration/docs/choose-application-integration-or-workflows"
		}, {
			"title": "Data mapping | Application Integration",
			"url": "https://docs.cloud.google.com/application-integration/docs/data-mapping-overview"
		}]
	},
	{
		"id": 279,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/279-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are leading a large-scale Google Cloud implementation project. Your development teams must deploy applications, but they do not have deep expertise in cloud-native patterns. This results in inconsistent and insecure deployments, including GKE clusters without appropriate logging and IAM roles that are overly permissive. You need to implement a system that enables these teams to deploy complete, pre-approved architectural patterns through self-service. The system must provide security and consistency by default while preserving high developer velocity and avoiding manual approval bottlenecks. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a central Cloud Monitoring dashboard and a set of custom alerts that fire whenever a non-compliant resource is detected."
			},
			{
				"key": "B",
				"text": "Use Service Catalog to define, govern, and offer a portfolio of approved products. Include Terraform scripts into Service Catalog items."
			},
			{
				"key": "C",
				"text": "Enforce a mandatory CI/CD pipeline using Cloud Build that requires every Terraform deployment to be reviewed and approved before the Terraform apply step can run."
			},
			{
				"key": "D",
				"text": "Use a combination of organization policies to restrict resource configurations and IAM recommender to periodically suggest improvements."
			}
		],
		"correct": "B",
		"explanation": "Google Cloud Service Catalog lets administrators curate and share approved solutions for internal users to discover and deploy. A catalog solution can use a Terraform configuration, so platform teams can package complete, validated infrastructure patterns that enforce secure defaults while allowing self-service deployment without a separate manual approval for each deployment.",
		"learnMore": [{
			"title": "Creating a Terraform configuration — Service Catalog",
			"url": "https://docs.cloud.google.com/service-catalog/docs/terraform-configuration"
		}, {
			"title": "Service Catalog documentation",
			"url": "https://docs.cloud.google.com/service-catalog/docs"
		}]
	},
	{
		"id": 280,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/280-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You are building a deep learning model that needs high-performance access to large volumes of media data currently held in Cloud Storage. Model training will run on multiple VM instances with attached GPUs, but the application must access the data as though it were on the local file system. You need to minimize cost and complexity. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Copy the data from Cloud Storage to Filestore, and then mount the Filestore volume as a local file system on your VM instances."
			},
			{
				"key": "B",
				"text": "Create a shared persistent disk, attach the disk to your VM instances, and load data from the Cloud Storage bucket."
			},
			{
				"key": "C",
				"text": "Use the gcsfuse command line tool to mount the Cloud Storage bucket as a local file system, and perform read/write operations in your bucket using standard file system semantics."
			},
			{
				"key": "D",
				"text": "Use the gsutil command line tool to download the data to your VM instances."
			}
		],
		"correct": "C",
		"explanation": "Cloud Storage FUSE mounts a Cloud Storage bucket as a local file system, allowing applications to read and write bucket objects through standard file-system semantics. This avoids copying the dataset into Filestore, persistent disks, or each VM, reducing extra storage cost and operational complexity.",
		"learnMore": [{
			"title": "Cloud Storage FUSE overview",
			"url": "https://docs.cloud.google.com/storage/docs/cloud-storage-fuse/overview"
		}]
	},
	{
		"id": 281,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/281-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your organization runs a 3-tier web application in the same Google Cloud Platform network. Each tier—web, API, and database—scales independently of the other tiers. Network traffic must pass from the web tier to the API tier and then to the database tier. Traffic must not pass directly between the web and database tiers.\n\nHow should you configure the network?",
		"choices": [
			{
				"key": "A",
				"text": "Add each tier to a different subnetwork"
			},
			{
				"key": "B",
				"text": "Set up software based firewalls on individual VMs"
			},
			{
				"key": "C",
				"text": "Add tags to each tier and set up routes to allow the desired traffic flow"
			},
			{
				"key": "D",
				"text": "Add tags to each tier and set up firewall rules to allow the desired traffic flow"
			}
		],
		"correct": "D",
		"explanation": "Google Cloud VPC firewall rules control whether traffic is allowed or denied, and network tags let those rules apply to all instances in each scalable tier. Assign distinct tags to the web, API, and database tiers; allow web-to-API and API-to-database traffic with targeted firewall rules, and do not allow web-to-database traffic. Routes determine packet paths and do not provide this tier-to-tier access control.",
		"learnMore": [{
			"title": "Use VPC firewall rules",
			"url": "https://cloud.google.com/firewall/docs/using-firewalls"
		}, {
			"title": "Add network tags",
			"url": "https://cloud.google.com/vpc/docs/add-remove-network-tags"
		}]
	},
	{
		"id": 282,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/282-designing-for-security-and-compliance",
		"stem": "Your company has a Google Cloud project that uses BigQuery for data warehousing. Some tables contain personally identifiable information (PII).\n\nOnly the compliance team can access the PII. All other information in the tables must be available to the data science team. You want to minimize cost and the time required to assign the appropriate table access. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "From the dataset where you have the source data, create views of tables that you want to share, excluding PII. 2. Assign an appropriate project-level IAM role to the members of the data science team. 3. Assign access controls to the dataset that contains the view."
			},
			{
				"key": "B",
				"text": "From the dataset where you have the source data, create materialized views of tables that you want to share, excluding PII. 2. Assign an appropriate project-level IAM role to the members of the data science team. 3. Assign access controls to the dataset that contains the view."
			},
			{
				"key": "C",
				"text": "Create a dataset for the data science team. 2. Create views of tables that you want to share, excluding PII. 3. Assign an appropriate project-level IAM role to the members of the data science team. 4. Assign access controls to the dataset that contains the view. 5. Authorize the view to access the source dataset."
			},
			{
				"key": "D",
				"text": "Create a dataset for the data science team. 2. Create materialized views of tables that you want to share, excluding PII. 3. Assign an appropriate project-level IAM role to the members of the data science team. 4. Assign access controls to the dataset that contains the view. 5. Authorize the view to access the source dataset."
			}
		],
		"correct": "C",
		"explanation": "An authorized logical view in a separate dataset can expose only the non-PII columns while allowing the data science team to query the view without direct access to the source dataset. Granting access to the view dataset and authorizing the view against the source dataset centralizes access management and avoids the additional storage and refresh cost of a materialized view.",
		"learnMore": [{
			"title": "Create an authorized view | BigQuery | Google Cloud Documentation",
			"url": "https://cloud.google.com/bigquery/docs/create-authorized-views"
		}, {
			"title": "Authorized views | BigQuery | Google Cloud Documentation",
			"url": "https://cloud.google.com/bigquery/docs/authorized-views"
		}]
	},
	{
		"id": 283,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/283-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company wants to migrate its 10-TB on-premises database export to Cloud Storage. You want to minimize the time required to complete this activity, the total cost, and database load. Bandwidth between the on-premises environment and Google Cloud is 1 Gbps. You want to follow Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Develop a Dataflow job to read data directly from the database and write it into Cloud Storage."
			},
			{
				"key": "B",
				"text": "Use the Data Transfer appliance to perform an offline migration."
			},
			{
				"key": "C",
				"text": "Use a commercial partner ETL solution to extract the data from the on-premises database and upload it into Cloud Storage."
			},
			{
				"key": "D",
				"text": "Compress the data and upload it with gsutil -m to enable multi-threaded copy."
			}
		],
		"correct": "D",
		"explanation": "With a 1-Gbps connection, an online upload of a 10-TB export is practical; Google describes Transfer Appliance as especially suitable when network bandwidth is limited or unavailable, and notes that reasonable connectivity such as 1 Gbps can make online transfer appropriate. Compressing the existing export reduces the transfer volume without rereading the database, while gsutil -m performs operations in parallel to improve upload throughput. This avoids the shipping delay and added appliance cost, as well as the database load of extracting data through Dataflow or an ETL tool.",
		"learnMore": [{
			"title": "Migrate to Google Cloud: Transfer your large datasets",
			"url": "https://cloud.google.com/architecture/migration-to-google-cloud-transferring-your-large-datasets"
		}, {
			"title": "Data transfer options",
			"url": "https://cloud.google.com/storage-transfer/docs/transfer-options"
		}]
	},
	{
		"id": 284,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/284-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company runs AI/ML workloads on graphics processing units (GPUs) in Google Kubernetes Engine (GKE). These workloads are deployed across production and development projects, and the production environment is business-critical and runs 24/7. You must ensure GPU capacity is always available during scaling events without being constrained by overall GPU availability. You also need to be able to shift unused GPU capacity from the production project to development projects as necessary. You want to follow Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a reservation in the production project, and then transfer the reservation to the development project when needed."
			},
			{
				"key": "B",
				"text": "Create a shared reservation in the production project, and then add the development project as a consumer project to move capacity when needed."
			},
			{
				"key": "C",
				"text": "Create an owner project with shared reservations, and then configure the production project and development project as consumer projects to consume capacity."
			},
			{
				"key": "D",
				"text": "Create a reservation in the production project, and then create a separate reservation in the development project to secure capacity."
			}
		],
		"correct": "C",
		"explanation": "Shared reservations guarantee capacity for matching GPU VM resources and can be consumed by multiple designated projects. Google recommends an owner project that creates and manages the shared reservations but does not consume them, with workload projects configured as consumer projects. This lets production and development draw from the same reserved capacity, maximizing use of capacity that production is not currently consuming.",
		"learnMore": [{
			"title": "Best practices for shared reservations",
			"url": "https://docs.cloud.google.com/compute/docs/instances/best-practices-shared-reservations"
		}, {
			"title": "Consuming reserved zonal resources in GKE",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/consuming-reservations?hl=en"
		}]
	},
	{
		"id": 285,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/285-managing-implementation",
		"stem": "You are moving a critical, on-premises, three-tier ecommerce application to Google Cloud. The application has tightly coupled dependencies across its web, application, and database tiers. The business has stringent performance and availability requirements and is concerned about the risks of an \"all-at-once\" migration. You want to follow Google-recommended practices to build a migration plan that systematically handles application dependencies and validates post-migration performance before the final production cutover. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Prioritize the establishment of a high-bandwidth, low-latency Cloud Interconnect connection, and then plan to migrate the database servers first."
			},
			{
				"key": "B",
				"text": "Plan a \"lift and shift\" migration for all application tiers to be executed simultaneously over a single weekend to minimize downtime."
			},
			{
				"key": "C",
				"text": "Redesign the application to be cloud-native using microservices before migration to eliminate dependencies and simplify workload testing."
			},
			{
				"key": "D",
				"text": "Use dependency mapping to group application components into waves, create a phased migration plan, and incorporate performance testing for each wave."
			}
		],
		"correct": "D",
		"explanation": "Google Cloud recommends mapping workload dependencies during discovery and assessment, then grouping interdependent workloads into migration waves and move groups. Phased waves enable risk reduction and feedback between deployments, while testing and validation of non-functional requirements—including performance and availability—helps confirm that each migrated wave meets operational requirements before production cutover.",
		"learnMore": [{
			"title": "About migration planning | Migration Center | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/migration-center/docs/migration-planning-overview"
		}, {
			"title": "Plan your migration waves | Migration Center | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/migration-center/docs/plan-migration-waves"
		}]
	},
	{
		"id": 286,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/286-designing-and-planning-a-cloud-solution-architecture",
		"stem": "TerramEarth intends to connect all 20 million vehicles in the field to the cloud. This raises the volume to 20 million 600-byte records per second, totaling 40 TB per hour.\n\nHow should the data ingestion be designed?",
		"choices": [
			{
				"key": "A",
				"text": "Vehicles write data directly to GCS"
			},
			{
				"key": "B",
				"text": "Vehicles write data directly to Google Cloud Pub/Sub"
			},
			{
				"key": "C",
				"text": "Vehicles stream data directly to Google BigQuery"
			},
			{
				"key": "D",
				"text": "Vehicles continue to write data using the existing system (FTP)"
			}
		],
		"correct": "B",
		"explanation": "Google Cloud Pub/Sub is an asynchronous, scalable messaging service designed to ingest and distribute streaming data from many producers, including IoT devices. It decouples vehicle publishers from downstream processing and storage, which can subsequently deliver the data to services such as BigQuery or Cloud Storage. Google documents Pub/Sub as supporting data-streaming use cases and workloads reaching millions of messages per second.",
		"learnMore": [{
			"title": "What is Pub/Sub?",
			"url": "https://docs.cloud.google.com/pubsub/docs/overview"
		}, {
			"title": "Architectural overview of Pub/Sub",
			"url": "https://docs.cloud.google.com/pubsub/architecture"
		}]
	},
	{
		"id": 287,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/287-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are designing the storage architecture for a financial analytics platform. The platform ingests and retains terabytes of transactional data each day, which supports both real-time fraud detection and long-term historical analysis.\n\nTransaction data from the most recent 30 days must be available with very low latency to the fraud-detection engine. Data more than 30 days old is accessed infrequently for quarterly reports, for which retrieval times of a few seconds are acceptable. All data must be retained for five years to satisfy compliance regulations.\n\nYou need to design the most cost-effective solution possible. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Store all transaction data in a Cloud Storage bucket using the Standard storage class for the entire five-year retention period."
			},
			{
				"key": "B",
				"text": "Ingest all data into BigQuery using time-partitioned tables, and rely on BigQuery’s automatic long-term storage pricing for data older than 90 days."
			},
			{
				"key": "C",
				"text": "Configure a Cloud Storage bucket with an Object Lifecycle Management policy to transition data from the Standard class to the Archive class after 30 days."
			},
			{
				"key": "D",
				"text": "Configure a Cloud Storage bucket with an Object Lifecycle Management policy to transition data from the Standard class to the Coldline class after 30 days."
			}
		],
		"correct": "D",
		"explanation": "Coldline storage is designed for data read or modified at most once per quarter and provides low-latency online access at a lower storage cost than Standard storage. Keeping the most recent 30 days in Standard storage satisfies the fraud-detection latency requirement, while an Object Lifecycle Management policy can automatically transition older objects to Coldline for the five-year retention period. Archive storage is better suited to data accessed less than once per year and has higher access costs.",
		"learnMore": [{
			"title": "Cloud Storage storage classes",
			"url": "https://cloud.google.com/storage/docs/storage-classes"
		}, {
			"title": "Object Lifecycle Management",
			"url": "https://cloud.google.com/storage/docs/lifecycle"
		}]
	},
	{
		"id": 288,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/288-designing-for-security-and-compliance",
		"stem": "For this question, refer to the Altostrat Media case study. Altostrat is worried about sophisticated, multi-vector Distributed Denial of Service (DDoS) attacks aimed at multiple layers of its infrastructure. DDoS attacks could disrupt video streaming and result in financial losses. You must mitigate this risk. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set up VPC Service Controls to restrict access to sensitive resources and prevent data exfiltration."
			},
			{
				"key": "B",
				"text": "Configure Cloud Next Generation Firewall (NGFW) with custom rules to filter malicious traffic at the network level."
			},
			{
				"key": "C",
				"text": "Deploy Google Cloud Armor with pre-configured and custom rules for L3/L4 and L7 protection"
			},
			{
				"key": "D",
				"text": "Activate Security Command Center to monitor security posture and detect potential threats."
			}
		],
		"correct": "C",
		"explanation": "Google Cloud Armor provides always-on protection against Layer 3 and Layer 4 volumetric and network-protocol DDoS attacks, while Cloud Armor security policies provide configurable Layer 7 protection. This combination mitigates multi-vector attacks before malicious traffic reaches streaming workloads.",
		"learnMore": [{
			"title": "Cloud Armor overview",
			"url": "https://docs.cloud.google.com/armor/docs/cloud-armor-overview"
		}]
	},
	{
		"id": 289,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/289-managing-implementation",
		"stem": "Your team is beginning development of a new application that uses a microservices architecture on Kubernetes Engine. As part of the development lifecycle, every code change pushed to the remote develop branch in your GitHub repository must be built and tested automatically. After the build and tests succeed, the applicable microservice must be deployed automatically to the development environment. You need to ensure that all code deployed to the development environment follows this process. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Have each developer install a pre-commit hook on their workstation that tests the code and builds the container when committing on the development branch. After a successful commit, have the developer deploy the newly built container image on the development cluster."
			},
			{
				"key": "B",
				"text": "Install a post-commit hook on the remote git repository that tests the code and builds the container when code is pushed to the development branch. After a successful commit, have the developer deploy the newly built container image on the development cluster."
			},
			{
				"key": "C",
				"text": "Create a Cloud Build trigger based on the development branch that tests the code, builds the container, and stores it in Artifact Registry. Create a deployment pipeline that watches for new images and deploys the new image on the development cluster. Ensure only the deployment tool has access to deploy new versions."
			},
			{
				"key": "D",
				"text": "Create a Cloud Build trigger based on the development branch to build a new container image and store it in Artifact Registry. Rely on Vulnerability Scanning to ensure the code tests succeed. As the final step of the Cloud Build process, deploy the new container image on the development cluster. Ensure only Cloud Build has access to deploy new versions."
			}
		],
		"correct": "C",
		"explanation": "A branch-based Cloud Build trigger centrally runs the required tests and creates the container image whenever code is pushed to the remote develop branch. A deployment pipeline that consumes the resulting image can deploy only artifacts that have passed that build, and exclusive deployment access for that tool prevents developers from bypassing the process. Vulnerability scanning evaluates container-image vulnerabilities and does not replace application build and test steps.",
		"learnMore": [{
			"title": "Cloud Build triggers",
			"url": "https://docs.cloud.google.com/build/docs/triggers"
		}, {
			"title": "Create and manage build triggers",
			"url": "https://docs.cloud.google.com/build/docs/automating-builds/create-manage-triggers"
		}]
	},
	{
		"id": 290,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/290-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "Your company plans to migrate its Windows Server 2022 environment from an on-premises data center to Google Cloud. You need to bring the licenses currently used by the on-premises virtual machines into the target cloud environment. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create an image of the on-premises virtual machines and upload into Cloud Storage.2. Import the image as a virtual disk on Compute Engine."
			},
			{
				"key": "B",
				"text": "Create standard instances on Compute Engine.2. Select as the OS the same Microsoft Windows version that is currently in use in the on-premises environment."
			},
			{
				"key": "C",
				"text": "Create an image of the on-premises virtual machine.2. Import the image as a virtual disk on Compute Engine.3. Create a standard instance on Compute Engine, selecting as the OS the same Microsoft Windows version that is currently in use in the on-premises environment.4. Attach a data disk that includes data that matches the created image."
			},
			{
				"key": "D",
				"text": "Create an image of the on-premises virtual machines.2. Import the image as a virtual disk on Compute Engine using --os=windows-2022-dc-v.3. Create a sole-tenancy instance on Compute Engine that uses the imported disk as a boot disk."
			}
		],
		"correct": "D",
		"explanation": "For a permitted Windows Server BYOL deployment, import the existing virtual disk with the appropriate OS and license configuration, then run the VM on dedicated sole-tenant hardware. Google-provided Windows images on standard Compute Engine instances use pay-as-you-go licensing rather than the existing license. License eligibility remains subject to the organization’s Microsoft agreement; Google notes that Windows Server 2022 is not eligible under Outsourcing Software Management Rights.",
		"learnMore": [{
			"title": "Bringing your own licenses — Compute Engine",
			"url": "https://cloud.google.com/compute/docs/nodes/bringing-your-own-licenses"
		}, {
			"title": "Microsoft Licensing on Google Cloud — Compute Engine",
			"url": "https://cloud.google.com/compute/docs/instances/windows/ms-licensing"
		}]
	},
	{
		"id": 291,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/291-designing-for-security-and-compliance",
		"stem": "A primary business objective is to be able to trust the data stored in your application. You want to record every change to the application data.\n\nHow can you design the logging system to verify the authenticity of its logs?",
		"choices": [
			{
				"key": "A",
				"text": "Write the log concurrently in the cloud and on premises"
			},
			{
				"key": "B",
				"text": "Use a SQL database and limit who can modify the log table"
			},
			{
				"key": "C",
				"text": "Digitally sign each timestamp and log entry and store the signature"
			},
			{
				"key": "D",
				"text": "Create a JSON dump of each log entry and store it in Google Cloud Storage"
			}
		],
		"correct": "C",
		"explanation": "Digital signatures cryptographically bind each timestamp and log entry to the signer. A valid signature can be verified later, and any modification to the signed content invalidates it, providing evidence of log integrity and authenticity.",
		"learnMore": []
	},
	{
		"id": 292,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/292-designing-for-security-and-compliance",
		"stem": "Your organization is deploying a new cloud-native application on Google Cloud and must ensure alignment with the ISO/IEC 27001 framework. You want to use Google Cloud security reports and documentation to help support your ISO/IEC 27001 audit process. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Engage an independent auditor to conduct an ISO/IEC 27001 audit of your organization's Google Cloud implementation."
			},
			{
				"key": "B",
				"text": "Download the ISO/IEC 27001 report for Google Cloud through internet search."
			},
			{
				"key": "C",
				"text": "Review the Compliance Reports Manager for information about ISO/IEC 27001 compliance and related documentation on obtaining reports through your Google Cloud account."
			},
			{
				"key": "D",
				"text": "Utilize the Cloud Audit Logs service for accessing and requesting the ISO/IEC 27001 reports."
			}
		],
		"correct": "C",
		"explanation": "Google Cloud makes ISO/IEC 27001 certificates and related compliance resources available through Compliance Reports Manager, including guidance on obtaining reports through a Google Cloud account. These materials can help an organization understand Google Cloud’s covered controls, while the organization remains responsible for its own ISO/IEC 27001 implementation and certification.",
		"learnMore": [{
			"title": "ISO/IEC 27001 - Compliance | Google Cloud",
			"url": "https://cloud.google.com/security/compliance/iso-27001"
		}, {
			"title": "Compliance reports manager | Google Cloud",
			"url": "https://cloud.google.com/security/compliance/compliance-reports-manager/"
		}]
	},
	{
		"id": 293,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/293-ensuring-solution-and-operations-excellence",
		"stem": "Your operations team has asked for help diagnosing a performance problem in a production application running on Compute Engine. The application drops requests that reach it under heavy load. The process list on affected instances shows one application process consuming all available CPU, and autoscaling has reached the instance upper limit. No other related systems, including the database, are experiencing abnormal load. You want production traffic to be served again as quickly as possible. Which action should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": "Change the autoscaling metric to agent.googleapis.com/memory/percent_used."
			},
			{
				"key": "B",
				"text": "Restart the affected instances on a staggered schedule."
			},
			{
				"key": "C",
				"text": "SSH to each instance and restart the application process."
			},
			{
				"key": "D",
				"text": "Increase the maximum number of instances in the autoscaling group."
			}
		],
		"correct": "D",
		"explanation": "A CPU-saturated managed instance group that has reached its autoscaling maximum cannot add capacity despite continued demand. Raising the autoscaler's maximum number of instances permits scale-out and distributes requests across additional application instances. Compute Engine autoscaling adds VMs when CPU utilization exceeds the configured target, subject to the configured maximum.",
		"learnMore": [{
			"title": "Scaling based on CPU utilization",
			"url": "https://cloud.google.com/compute/docs/autoscaler/scaling-cpu"
		}, {
			"title": "Autoscaling groups of instances",
			"url": "https://cloud.google.com/compute/docs/autoscaler"
		}]
	},
	{
		"id": 294,
		"status": "Retired",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/294-designing-for-security-and-compliance",
		"stem": "For this question, refer to the TerramEarth case study. You are moving a Linux-based application from your private data center to Google Cloud. The TerramEarth security team has sent you several recently published Linux vulnerabilities from Common Vulnerabilities and Exposures (CVE). You need help understanding how these vulnerabilities might affect your migration. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Open a support case regarding the CVE and chat with the support engineer."
			},
			{
				"key": "B",
				"text": "Read the CVEs from the Google Cloud Status Dashboard to understand the impact."
			},
			{
				"key": "C",
				"text": "Read the CVEs from the Google Cloud Platform Security Bulletins to understand the impact."
			},
			{
				"key": "D",
				"text": "Post a question regarding the CVE in Stack Overflow to get an explanation."
			},
			{
				"key": "E",
				"text": "Post a question regarding the CVE in a Google Cloud discussion group to get an explanation."
			}
		],
		"correct": "AC",
		"explanation": "Google Cloud Security Bulletins provide official information about security vulnerabilities affecting Google Cloud products, including CVE impact and mitigation guidance. A Google Cloud support case provides access to a support engineer for assistance applying that information to a specific environment and migration.",
		"learnMore": [{
			"title": "Google Cloud Security Bulletins",
			"url": "https://docs.cloud.google.com/support/bulletins"
		}]
	},
	{
		"id": 295,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/295-ensuring-solution-and-operations-excellence",
		"stem": "For this question, use the EHR Healthcare case study. Because infrastructure administration costs are increasing, you want to migrate the legacy relational database systems to Google Cloud. You must maintain the strict uptime requirements with limited in-house expertise. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use the Database Migration Service (DMS) to migrate the MySQL databases to Cloud SQL."
			},
			{
				"key": "B",
				"text": "Backup and restore the databases to Cloud SQL instances with minimal changes."
			},
			{
				"key": "C",
				"text": "Leverage AlloyDB to migrate the on-premises databases."
			},
			{
				"key": "D",
				"text": "Set up database replication to Cloud SQL instances using native database tools, and incrementally switch applications to use the replicas."
			}
		],
		"correct": "A",
		"explanation": "Database Migration Service provides a managed migration path from MySQL to Cloud SQL, including an initial data load and continuous replication for a low-downtime cutover. Cloud SQL reduces database-administration effort and supports regional high availability, making it appropriate for stringent availability requirements with limited operational expertise.",
		"learnMore": [{
			"title": "Migrate a database to Cloud SQL for MySQL by using Database Migration Service",
			"url": "https://docs.cloud.google.com/database-migration/docs/mysql/quickstart"
		}, {
			"title": "Types of migration — Database Migration Service for MySQL",
			"url": "https://docs.cloud.google.com/database-migration/docs/mysql/migration-types"
		}]
	},
	{
		"id": 296,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/296-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your product team is developing a critical, customer-facing application on Google Cloud. The development team wants to use Spanner for its database to benefit from its horizontal scalability and low operational overhead. However, the FinOps team is concerned about Spanner's direct monthly cost and has proposed using a self-managed PostgreSQL database on Compute Engine VMs instead.\n\nYou need to resolve this conflict and ensure the project proceeds with an architecturally sound database selection that balances technical requirements and financial constraints. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Provide the development team with a reference architecture for deploying a highly available PostgreSQL cluster on a regional managed instance group (MIG)."
			},
			{
				"key": "B",
				"text": "Suggest using Cloud SQL for PostgreSQL as a compromise to get a managed service at a lower cost than Spanner."
			},
			{
				"key": "C",
				"text": "Develop a total cost of ownership (TCO) analysis that includes operational overhead, and present it in a workshop to facilitate a decision."
			},
			{
				"key": "D",
				"text": "Cite the reliability and performance optimization pillars of the Google Cloud Well-Architected Framework to formally justify the use of Spanner."
			}
		],
		"correct": "C",
		"explanation": "A total cost of ownership analysis compares more than direct database charges: it accounts for compute, storage, network, one-time costs, and continuing operational expenses. This enables a fact-based workshop decision that weighs Spanner's managed scalability and operational benefits against the cost and operational burden of a self-managed PostgreSQL deployment.",
		"learnMore": [{
			"title": "Assess your migration | Spanner | Google Cloud Documentation",
			"url": "https://cloud.google.com/spanner/docs/assess-migration"
		}, {
			"title": "Spanner operational guidelines | Google Cloud Documentation",
			"url": "https://cloud.google.com/spanner/operational-guidelines"
		}]
	},
	{
		"id": 297,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/297-ensuring-solution-and-operations-excellence",
		"stem": "Dress4Win has end-to-end tests that cover 100% of its endpoints. They want to ensure that moving to the cloud does not introduce any new bugs.\n\nWhich additional testing method should the developers use to prevent an outage?",
		"choices": [
			{
				"key": "A",
				"text": "They should enable Google Stackdriver Debugger on the application code to show errors in the code."
			},
			{
				"key": "B",
				"text": "They should add additional unit tests and production scale load tests on their cloud staging environment."
			},
			{
				"key": "C",
				"text": "They should run the end-to-end tests in the cloud staging environment to determine if the code is working as intended."
			},
			{
				"key": "D",
				"text": "They should add canary tests so developers can measure how much of an impact the new release causes to latency."
			}
		],
		"correct": "C",
		"explanation": "Running the existing end-to-end suite in a cloud staging environment validates the complete application behavior in the actual target environment before production release. This exposes migration-specific defects in cloud configuration, service interactions, and deployment behavior while a rollback or correction can still occur safely. Google Cloud guidance describes staging as the final validation step before production and recommends end-to-end testing alongside other test types.",
		"learnMore": [{
			"title": "Automate and manage change",
			"url": "https://cloud.google.com/architecture/framework/operational-excellence/automate-and-manage-change"
		}, {
			"title": "Environment hybrid pattern",
			"url": "https://cloud.google.com/architecture/hybrid-multicloud-patterns-and-practices/environment-hybrid-pattern"
		}]
	},
	{
		"id": 298,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/298-designing-for-security-and-compliance",
		"stem": "Every 12 months, auditors visit your teams and ask to review all Google Cloud Identity and Access Management (Cloud IAM) policy changes made during the preceding 12 months. You want to simplify and speed up the analysis and audit process.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create custom Cloud Monitoring alerts and send them to the auditor"
			},
			{
				"key": "B",
				"text": "Enable Logging export to Google BigQuery and use ACLs and views to scope the data shared with the auditor"
			},
			{
				"key": "C",
				"text": "Use Cloud Run functions to transfer log entries to Google Cloud SQL and use ACLs and views to limit an auditor's view"
			},
			{
				"key": "D",
				"text": "Enable Google Cloud Storage (GCS) log export to audit logs into a GCS bucket and delegate access to the bucket"
			}
		],
		"correct": "B",
		"explanation": "Cloud Audit Logs can be routed to a BigQuery dataset for analysis. BigQuery provides SQL querying across the retained audit data, and IAM controls together with views can limit an auditor to the appropriate subset of records without granting unrestricted access to all log data.",
		"learnMore": [{
			"title": "Route log entries",
			"url": "https://docs.cloud.google.com/logging/docs/routing/overview"
		}, {
			"title": "Cloud Audit Logs overview",
			"url": "https://docs.cloud.google.com/logging/docs/audit"
		}]
	},
	{
		"id": 299,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/299-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company needs to optimize Google Cloud costs for its development and staging environments. These environments are workstations used by developers Monday through Friday, from 9:00 AM to 6:00 PM local time. Currently, the environments run on a fleet of nl-standard-4 Compute Engine instances that operate 24/7, resulting in a high monthly cost for resources that are idle more than 70% of the time. You must implement a solution that significantly lowers the monthly cost of these non-production environments without affecting the development team’s productivity during work hours. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Schedule the virtual machines to start and stop to match your team’s work schedule."
			},
			{
				"key": "B",
				"text": "Purchase three-year committed use discounts (CUDs) for the existing nl-standard-4 instances."
			},
			{
				"key": "C",
				"text": "Upgrade all instances to the N2 machine series."
			},
			{
				"key": "D",
				"text": "Re-architect the environments to run on a regional managed instance group (MIG) with autoscaling enabled."
			}
		],
		"correct": "A",
		"explanation": "Compute Engine instance schedules can automatically start and stop VM instances on a recurring timetable, including a local time zone. Stopping the non-production workstations outside Monday–Friday working hours eliminates most idle compute runtime while keeping them available when developers need them.",
		"learnMore": [{
			"title": "Schedule a VM instance to start and stop",
			"url": "https://docs.cloud.google.com/compute/docs/instances/schedule-instance-start-stop"
		}]
	},
	{
		"id": 300,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/300-designing-for-security-and-compliance",
		"stem": "A large multinational company is migrating to Google Cloud. It has distinct business units: Finance, Marketing, and Research and Development (R&D). The central security team has established the following governance requirements for each unit:\n\nFinance: Must be limited to deploying resources only in the specific compliant regions us-central1 and europe-west2. Access to its projects must be strictly controlled by a dedicated finance-admins group.\n\nMarketing: Requires separate production and development environments, with different teams responsible for managing each environment.\n\nR&D: Needs maximum flexibility to test new services, but must be fully isolated so it cannot affect production systems.\n\nGlobal Auditing: A central compliance team needs read-only access to view every resource across the entire company for auditing.\n\nYou must design a resource hierarchy that enforces these security policies at scale, follows the Google Cloud Well-Architected Framework, and provides each business unit with the appropriate level of autonomy. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a folder for each department under the root Organization node. Apply the resource location Organization Policy on the Finance folder. Within the Marketing folder, create separate projects for mktg-prod and mktg-dev. Grant the compliance team the roles/viewer role at the Organization level."
			},
			{
				"key": "B",
				"text": "Place all projects directly under the Organization node. Use network tags and service accounts to enforce security boundaries between the different department workloads. Apply the resource location Organization Policy on the Finance project."
			},
			{
				"key": "C",
				"text": "Create separate Google Cloud Organizations for each department (Finance, Marketing, and R&D). Grant the compliance team the roles/viewer role for each organization."
			},
			{
				"key": "D",
				"text": "Create a single project for each department. Apply the resource location policy directly to the Finance project. Grant the compliance team the roles/browser role on each project individually."
			}
		],
		"correct": "A",
		"explanation": "Google Cloud folders are policy and IAM inheritance boundaries that support delegated administration, security isolation, and scalable governance. Applying the resource-location Organization Policy to the Finance folder constrains all descendant projects to the approved locations, while department folders allow separate administrative control and isolation. Separate Marketing production and development projects create distinct environment boundaries. Granting roles/viewer at the Organization level gives the compliance team inherited read-only access throughout the organization hierarchy.",
		"learnMore": [{
			"title": "About the Google Cloud resource hierarchy",
			"url": "https://cloud.google.com/resource-manager/docs/cloud-platform-resource-hierarchy"
		}, {
			"title": "Manage projects within folders",
			"url": "https://cloud.google.com/resource-manager/docs/manage-projects-within-folder"
		}]
	},
	{
		"id": 301,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/301-designing-for-security-and-compliance",
		"stem": "You manage your company’s Google Cloud environment. Multiple departments require access to their own projects, and all members within a department will have the same project responsibilities. You want to organize the Google Cloud environment to minimize maintenance and maximize visibility of IAM permissions as each department’s projects are created and retired. You want to follow Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Grant all department members the required IAM permissions for their respective projects."
			},
			{
				"key": "B",
				"text": "Create a Google Group per department and add all department members to their respective groups. Create a folder per department and grant the respective group the required IAM permissions at the folder level. Add the projects under the respective folders."
			},
			{
				"key": "C",
				"text": "Create a folder per department and grant the respective members of the department the required IAM permissions at the folder level. Structure all projects for each department under the respective folders."
			},
			{
				"key": "D",
				"text": "Create a Google Group per department and add all department members to their respective groups. Grant each group the required IAM permissions for their respective projects."
			}
		],
		"correct": "B",
		"explanation": "Google Cloud recommends using groups when multiple principals need the same access, instead of assigning roles to individual users. Roles granted at a folder are inherited by projects under that folder; therefore, a department group with IAM roles assigned at its department folder receives consistent access across that department’s projects while membership and permissions are managed centrally.",
		"learnMore": [{
			"title": "Using resource hierarchy for access control",
			"url": "https://docs.cloud.google.com/iam/docs/resource-hierarchy-access-control"
		}, {
			"title": "Understanding allow policies",
			"url": "https://docs.cloud.google.com/iam/docs/allow-policies"
		}]
	},
	{
		"id": 302,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/302-designing-for-security-and-compliance",
		"stem": "To strengthen governance and security, your organization has organized its Google Cloud environment with folders for separate business units. Every business-unit folder contains development, staging, and production subfolders that must meet internal security controls:\n\nProduction workloads must, by default, be protected from direct internet ingress unless they are explicitly tagged.\n\nThe application must be reachable by customers over HTTPS.\n\nYou need to create a scalable, enforceable model that blocks internet ingress traffic to production folders while selectively permitting direct HTTPS traffic to the required virtual machines. You must also make sure individual project teams cannot override these controls after they are deployed for all existing and future production projects. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "At each production folder, apply a hierarchical firewall policy to deny all ingress except for HTTPS to tagged VMs."
			},
			{
				"key": "B",
				"text": "Mandate the application teams to deploy a Terraform module to create VPC firewall rules in each project that deny ingress and allow HTTPS."
			},
			{
				"key": "C",
				"text": "At the organization root, apply a hierarchical firewall policy to deny all ingress except for HTTPS to tagged VMs."
			},
			{
				"key": "D",
				"text": "At each production folder, use an organization policy to block all external IPs and require teams to use external Application Load Balancers."
			}
		],
		"correct": "A",
		"explanation": "A hierarchical firewall policy associated with each production folder applies to every descendant project and its VPC resources, including projects created later. It can use a higher-priority HTTPS allow rule targeted to the approved VM group, followed by a lower-priority deny rule for other internet ingress. Hierarchical firewall rules inherited from a higher resource level cannot be overridden by lower-level project or VPC firewall rules, providing centrally enforced protection. Secure tags can target the approved VM group in hierarchical firewall rules.",
		"learnMore": [{
			"title": "Hierarchical firewall policies",
			"url": "https://cloud.google.com/firewall/docs/firewall-policies"
		}, {
			"title": "Create hierarchical firewall policies and rules",
			"url": "https://cloud.google.com/firewall/docs/using-firewall-policies"
		}]
	},
	{
		"id": 303,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/303-ensuring-solution-and-operations-excellence",
		"stem": "For this question, use the Helicopter Racing League (HRL) case study.\n\nA recent finance audit of cloud infrastructure found an exceptionally high number of Compute Engine instances allocated for video encoding and transcoding. You suspect these Virtual Machines are zombie machines that were not deleted after their workloads completed. You need to quickly obtain a list of idle VM instances. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Log into each Compute Engine instance and collect disk, CPU, memory, and network usage statistics for analysis."
			},
			{
				"key": "B",
				"text": "Use the gcloud compute instances list to list the virtual machine instances that have the idle: true label set."
			},
			{
				"key": "C",
				"text": "Use the gcloud recommender command to list the idle virtual machine instances."
			},
			{
				"key": "D",
				"text": "From the Google Console, identify which Compute Engine instances in the managed instance groups are no longer responding to health check probes."
			}
		],
		"correct": "C",
		"explanation": "Compute Engine’s Idle VM Recommender uses Cloud Monitoring system metrics to identify idle VM instances and exposes those recommendations through gcloud recommender recommendations list with the google.compute.instance.IdleResourceRecommender recommender. This provides a direct list of VMs that are candidates for removal.",
		"learnMore": [{
			"title": "View and apply idle VM recommendations",
			"url": "https://docs.cloud.google.com/compute/docs/instances/viewing-and-applying-idle-vm-recommendations?hl=en"
		}, {
			"title": "Idle VM recommendations overview",
			"url": "https://docs.cloud.google.com/compute/docs/instances/idle-vm-recommendations-overview?hl=en"
		}]
	},
	{
		"id": 304,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/304-ensuring-solution-and-operations-excellence",
		"stem": "For this question, refer to the TerramEarth case study. Taking the technical requirements into account, how should you reduce unplanned vehicle downtime in GCP?",
		"choices": [
			{
				"key": "A",
				"text": "Use BigQuery as the data warehouse. Connect all vehicles to the network and stream data into BigQuery using Cloud Pub/Sub and Cloud Dataflow. Use Google Data Studio for analysis and reporting."
			},
			{
				"key": "B",
				"text": "Use BigQuery as the data warehouse. Connect all vehicles to the network and upload gzip files to a Multi-Regional Cloud Storage bucket using gcloud. Use Google Data Studio for analysis and reporting."
			},
			{
				"key": "C",
				"text": "Use Cloud Dataproc Hive as the data warehouse. Upload gzip files to a Multi-Regional Cloud Storage bucket. Upload this data into BigQuery using gcloud. Use Google Data Studio for analysis and reporting."
			},
			{
				"key": "D",
				"text": "Use Cloud Dataproc Hive as the data warehouse. Directly stream data into partitioned Hive tables. Use Pig scripts to analyze data."
			}
		],
		"correct": "A",
		"explanation": "Reducing vehicle downtime requires current telemetry for timely predictive maintenance and replacement-parts planning. Pub/Sub can ingest events from connected vehicles, and Dataflow can process the streaming data and write it to BigQuery for low-latency analytics and reporting. Periodic gzip-file uploads leave the data stale, while a Dataproc/Hive solution adds operational complexity without improving the real-time ingestion path.",
		"learnMore": [{
			"title": "Dataflow overview",
			"url": "https://cloud.google.com/dataflow/docs/overview"
		}, {
			"title": "Stream from Pub/Sub to BigQuery",
			"url": "https://cloud.google.com/dataflow/docs/tutorials/dataflow-stream-to-bigquery"
		}]
	},
	{
		"id": 305,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/305-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You must deploy a stateful workload on Google Cloud. The workload can scale horizontally, but every instance must read from and write to the same POSIX filesystem. Under high load, the stateful workload must support up to 100 MB/s of writes. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use a persistent disk for each instance."
			},
			{
				"key": "B",
				"text": "Use a regional persistent disk for each instance."
			},
			{
				"key": "C",
				"text": "Create a Cloud Filestore instance and mount it in each instance."
			},
			{
				"key": "D",
				"text": "Create a Cloud Storage bucket and mount it in each instance using gcsfuse."
			}
		],
		"correct": "C",
		"explanation": "Cloud Filestore supplies a shared, POSIX-compliant NFS filesystem that multiple instances can mount concurrently. Its performance can be provisioned to meet the required write throughput. Persistent Disk options are per-instance block storage rather than a shared filesystem, and Cloud Storage FUSE is not POSIX compliant.",
		"learnMore": [{
			"title": "Filestore overview",
			"url": "https://cloud.google.com/filestore/docs/overview"
		}, {
			"title": "About instance performance",
			"url": "https://cloud.google.com/filestore/docs/performance"
		}]
	},
	{
		"id": 306,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/306-designing-for-security-and-compliance",
		"stem": "You are designing a new application feature for a healthcare provider located in Qatar. The feature must summarize sensitive patient notes submitted by clinicians. A critical requirement is that the contents of these patient notes must never be processed outside Qatar's borders. You want to use a powerful, pretrained generative model for the summarization task while strictly complying with the data-residency constraint. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Write application code that sends the patient notes explicitly to the Gemini API endpoint in Qatar for summarization. Protect the API by VPC-Service Controls."
			},
			{
				"key": "B",
				"text": "Use Model Garden to select a Gemma model. Deploy this model to an Agent Platform endpoint within a Google Cloud region located in Qatar."
			},
			{
				"key": "C",
				"text": "Use the Cloud Natural Language API to analyze the text and configure it to generate a summary of the patient notes."
			},
			{
				"key": "D",
				"text": "Gather a large, anonymized dataset of medical notes. Use Agent Platform Managed Training to train a custom summarization model from scratch, deploying it in a Qatar region."
			}
		],
		"correct": "B",
		"explanation": "Deploying a Gemma model from Model Garden to an Agent Platform endpoint in Doha, Qatar (me-central1) keeps online inference within the selected regional deployment while using a pretrained generative model. Doha supports Agent Platform custom-model online inference, and Model Garden supports deploying Gemma models to Agent Platform endpoints. VPC Service Controls helps mitigate data-exfiltration risks but does not itself establish the geographic location in which a Gemini API request is processed.",
		"learnMore": [{
			"title": "Agent Platform locations",
			"url": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/machine-learning/general/locations"
		}, {
			"title": "Deploy Gemma using Model Garden and Agent Platform endpoints",
			"url": "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/model-garden/deploy-and-inference-tutorial"
		}]
	},
	{
		"id": 307,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/307-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A customer needs to capture multiple GBs of aggregate, real-time key performance indicators (KPIs) from game servers running on Google Cloud Platform and monitor those KPIs with low latency. How should they capture the KPIs?",
		"choices": [
			{
				"key": "A",
				"text": "Store time-series data from the game servers in Google Bigtable, and view it using Google Data Studio."
			},
			{
				"key": "B",
				"text": "Output custom metrics to Cloud Monitoring from the game servers, and create a dashboard in Cloud Monitoring to view them."
			},
			{
				"key": "C",
				"text": "Schedule BigQuery load jobs to ingest analytics files uploaded to Cloud Storage every ten minutes, and visualize the results in Google Data Studio."
			},
			{
				"key": "D",
				"text": "Insert the KPIs into Firestore in Datastore mode entities, and run ad hoc analysis and visualizations of them in Cloud Datalab."
			}
		],
		"correct": "B",
		"explanation": "Cloud Monitoring supports user-defined (custom) metrics for application-specific data sent by instrumented applications. Those metric time series can be displayed on custom dashboards, providing the appropriate real-time operational monitoring workflow. Cloud Monitoring is part of Google Cloud Observability.",
		"learnMore": [{
			"title": "User-defined metrics overview",
			"url": "https://docs.cloud.google.com/monitoring/custom-metrics"
		}, {
			"title": "Display metric data on a custom dashboard",
			"url": "https://docs.cloud.google.com/monitoring/charts"
		}]
	},
	{
		"id": 308,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/308-ensuring-solution-and-operations-excellence",
		"stem": "You have an application running in Google Kubernetes Engine (GKE). During the past 2 weeks, customers have reported that a particular part of the application returns errors very frequently. No logging or monitoring solution is currently enabled on the GKE cluster. You want to diagnose the issue, but have been unable to reproduce it. You want to minimize disruption to the application. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Update your GKE cluster to use Cloud Logging and Cloud Monitoring. 2. Use the GKE Monitoring dashboard to investigate logs from affected Pods."
			},
			{
				"key": "B",
				"text": "Create a new GKE cluster with Cloud Logging and Cloud Monitoring enabled. 2. Migrate the affected Pods to the new cluster, and redirect traffic for those Pods to the new cluster. 3. Use the GKE Monitoring dashboard to investigate logs from affected Pods."
			},
			{
				"key": "C",
				"text": "Update your GKE cluster to use Cloud Logging and Cloud Monitoring, and deploy Prometheus. 2. Set an alert to trigger whenever the application returns an error."
			},
			{
				"key": "D",
				"text": "Create a new GKE cluster with Cloud Logging and Cloud Monitoring enabled, and deploy Prometheus. 2. Migrate the affected Pods to the new cluster, and redirect traffic for those Pods to the new cluster. 3. Set an alert to trigger whenever the application returns an error."
			}
		],
		"correct": "A",
		"explanation": "Enabling Cloud Logging and Cloud Monitoring for the existing GKE cluster provides workload logging and monitoring without migrating Pods or redirecting production traffic. Workload logs can be examined for the affected Pods to diagnose intermittent customer-facing errors. Creating a replacement cluster is unnecessary disruption, while deploying Prometheus and setting an alert primarily supports future detection rather than investigating the observed errors.",
		"learnMore": [{
			"title": "About GKE logs",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/about-logs"
		}, {
			"title": "View GKE logs",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/view-logs"
		}]
	},
	{
		"id": 309,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/309-ensuring-solution-and-operations-excellence",
		"stem": "A company runs a custom-built application on a Compute Engine virtual machine (VM). The application processes real-time sales data and writes it to a zonal Persistent Disk. A recent internal audit requires a backup and recovery plan that protects against zonal failures. The company has a strict policy requiring all backup data to be retained for at least 90 days and stored in a separate project with restricted access. You need a fully automated backup solution that satisfies these requirements with minimal operational overhead. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Write a script to create daily backups of the Persistent Disk. Copy the backups to a different zone and apply a label to each snapshot to indicate the deletion date."
			},
			{
				"key": "B",
				"text": "Use gcloud commands to create snapshots of the Persistent Disk. Store the snapshots in a regional Cloud Storage bucket and configure a lifecycle rule to delete objects older than 90 days."
			},
			{
				"key": "C",
				"text": "Create a snapshot schedule to automatically create Persistent Disk snapshots and use a script to move and store them in a multi-regional Cloud Storage bucket."
			},
			{
				"key": "D",
				"text": "Use the Backup and Disaster Recovery (DR) service to create a backup plan. Configure the backup plan to take daily snapshots and store them in a backup vault with a 90-day retention policy."
			}
		],
		"correct": "D",
		"explanation": "Google Cloud Backup and DR backup plans can automatically create scheduled backups for Compute Engine disks and retain them in a backup vault. Backup vaults provide isolated storage with enforced retention, and a centralized model can place backup vaults and backup plans in an administrator project while protecting resources in separate service projects. A 90-day vault retention policy therefore meets the required retention period and supports restricted access with minimal operational management.",
		"learnMore": [{
			"title": "Backup vaults for immutable and indelible backups",
			"url": "https://docs.cloud.google.com/backup-disaster-recovery/docs/concepts/backup-vault?hl=en"
		}, {
			"title": "Back up disks to a backup vault",
			"url": "https://docs.cloud.google.com/backup-disaster-recovery/docs/cloud-console/compute/disk-backup"
		}]
	},
	{
		"id": 310,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/310-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Mountkirk Games has deployed its new backend on Google Cloud Platform (GCP). You want to establish a thorough testing process for new backend versions before they are released publicly. You want the testing environment to scale cost-effectively. How should you design the process?",
		"choices": [
			{
				"key": "A",
				"text": "Create a scalable environment in GCP for simulating production load"
			},
			{
				"key": "B",
				"text": "Use the existing infrastructure to test the GCP-based backend at scale"
			},
			{
				"key": "C",
				"text": "Build stress tests into each component of your application using resources internal to GCP to simulate load"
			},
			{
				"key": "D",
				"text": "Create a set of static environments in GCP to test different levels of load ג€\" for example, high, medium, and low"
			}
		],
		"correct": "A",
		"explanation": "A scalable, production-like GCP environment enables end-to-end load testing of the backend under simulated production demand. Elastic capacity can increase for a test and decrease afterward, avoiding the cost and inflexibility of permanently provisioned static test environments. Google Cloud recommends automated nonfunctional testing, often combined with performance or load testing, to verify that an application scales as expected.",
		"learnMore": [{
			"title": "Patterns for scalable and resilient apps",
			"url": "https://cloud.google.com/architecture/scalable-and-resilient-apps"
		}, {
			"title": "Take advantage of elasticity",
			"url": "https://cloud.google.com/architecture/framework/performance-optimization/elasticity"
		}]
	},
	{
		"id": 311,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/311-designing-for-security-and-compliance",
		"stem": "You are deploying a new three-tier application to Compute Engine instances in one Virtual Private Cloud (VPC). The architecture is divided into three subnets: a web-tier subnet, an application-tier subnet, and a database-tier subnet.\n\nThe web tier must receive traffic only from an external load balancer.\n\nThe application tier must receive traffic only from the web tier.\n\nThe database tier must receive traffic only from the application tier.\n\nYou need to enforce strict traffic-flow control while following Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure Cloud NAT for each subnet, and create Google Cloud Armor policies to filter traffic between the tiers based on their IP address ranges."
			},
			{
				"key": "B",
				"text": "Create a single VPC firewall rule with a high priority that allows ingress traffic on all ports between the IP address ranges of the three subnets."
			},
			{
				"key": "C",
				"text": "Use a combination of network tags and service accounts. Apply a unique network tag and a dedicated service account to the instances in each tier. Then create specific firewall rules that allow ingress traffic based on the source service account or tag of the upstream tier."
			},
			{
				"key": "D",
				"text": "Set up VPC Network Peering between the web tier and application tier subnets, and another peering connection between the application tier and database tier subnets."
			}
		],
		"correct": "C",
		"explanation": "VPC firewall rules should follow least privilege: allow only the required protocols, ports, sources, and targets. Tier-specific service accounts (or, less strictly, network tags) enable ingress rules that permit only the upstream tier to reach each downstream tier. Google recommends service-account-based source and target filtering when strict control is needed because service accounts are IAM-controlled identities, whereas network tags can be changed by principals able to edit an instance. A firewall rule cannot mix service-account and network-tag criteria in the same rule, so the rules should consistently use one compatible method—preferably service accounts.",
		"learnMore": [{
			"title": "VPC firewall rules",
			"url": "https://docs.cloud.google.com/firewall/docs/firewalls"
		}, {
			"title": "Use VPC firewall rules",
			"url": "https://docs.cloud.google.com/firewall/docs/using-firewalls"
		}]
	},
	{
		"id": 312,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/312-managing-implementation",
		"stem": "You are building an application with several microservices that must remain internal to the cluster. You need to configure each microservice with a particular number of replicas. You also need every microservice to be reachable from any other microservice in a consistent way, irrespective of how many replicas it scales to. You must implement this solution on Google Kubernetes Engine. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy each microservice as a Deployment. Expose the Deployment in the cluster using a Service, and use the Service DNS name to address it from other microservices within the cluster."
			},
			{
				"key": "B",
				"text": "Deploy each microservice as a Deployment. Expose the Deployment in the cluster using an Ingress, and use the Ingress IP address to address the Deployment from other microservices within the cluster."
			},
			{
				"key": "C",
				"text": "Deploy each microservice as a Pod. Expose the Pod in the cluster using a Service, and use the Service DNS name to address the microservice from other microservices within the cluster."
			},
			{
				"key": "D",
				"text": "Deploy each microservice as a Pod. Expose the Pod in the cluster using an Ingress, and use the Ingress IP address name to address the Pod from other microservices within the cluster."
			}
		],
		"correct": "A",
		"explanation": "A Deployment manages the desired number of replicated Pods. A Kubernetes Service provides a stable internal endpoint and DNS name for the selected Pods, and load-balances requests across them as replicas scale. This keeps service-to-service addressing independent of changing Pod IPs and replica counts.",
		"learnMore": [{
			"title": "Understand Kubernetes Services",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/service"
		}, {
			"title": "About kube-dns for GKE",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/kube-dns"
		}]
	},
	{
		"id": 313,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/313-designing-for-security-and-compliance",
		"stem": "Your customer is migrating its corporate applications to Google Cloud Platform. The security team needs detailed visibility into every project in the organization. You provision Google Cloud Resource Manager and configure yourself as the organization administrator.\n\nWhich Google Cloud Identity and Access Management (Cloud IAM) roles should you assign to the security team?",
		"choices": [
			{
				"key": "A",
				"text": "Org viewer, project owner"
			},
			{
				"key": "B",
				"text": "Org viewer, project viewer"
			},
			{
				"key": "C",
				"text": "Org admin, project browser"
			},
			{
				"key": "D",
				"text": "Project owner, network admin"
			}
		],
		"correct": "B",
		"explanation": "The Organization Viewer role provides visibility into the organization, and the Project Viewer role provides read-only visibility into project resources. A role granted at the organization level is inherited by its descendant projects, giving the security team visibility across all projects without owner or administrator privileges.",
		"learnMore": [{
			"title": "Resource Manager roles and permissions",
			"url": "https://cloud.google.com/iam/docs/roles-permissions/resourcemanager"
		}, {
			"title": "Manage access to projects, folders, and organizations",
			"url": "https://cloud.google.com/iam/docs/granting-changing-revoking-access"
		}]
	},
	{
		"id": 314,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/314-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A company has a stateless web API that performs scientific calculations. The web API runs on one Google Kubernetes Engine (GKE) cluster, currently deployed in us-central1. The company has expanded to provide its API to customers in Asia and wants to reduce latency for users there.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a second GKE cluster in asia-southeast1, and expose both APIs using a Service of type LoadBalancer. Add the public IPs to the Cloud DNS zone."
			},
			{
				"key": "B",
				"text": "Use a global external Application Load Balancer with Cloud CDN enabled."
			},
			{
				"key": "C",
				"text": "Create a second GKE cluster in asia-southeast1, and use Multi Cluster Ingress to create a global external Application Load Balancer."
			},
			{
				"key": "D",
				"text": "Increase the memory and CPU allocated to the application in the cluster."
			}
		],
		"correct": "C",
		"explanation": "A second GKE cluster in an Asian region places API workloads nearer to Asian users. A multi-cluster global external Application Load Balancer provides a single globally reachable endpoint with backends across clusters and supports proximity-based routing, reducing latency to a suitable regional backend. Cloud CDN is primarily useful for cacheable responses and does not make uncached scientific calculations execute nearer to users.",
		"learnMore": [{
			"title": "Multi Cluster Ingress | GKE networking",
			"url": "https://cloud.google.com/kubernetes-engine/docs/concepts/multi-cluster-ingress"
		}, {
			"title": "Setting up Multi Cluster Ingress | GKE networking",
			"url": "https://cloud.google.com/kubernetes-engine/docs/how-to/multi-cluster-ingress-setup"
		}]
	},
	{
		"id": 315,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/315-designing-for-security-and-compliance",
		"stem": "You need to store critical business information in Cloud Storage buckets. The information changes regularly, but previous versions must be referenced regularly. You need to ensure there is a record of every change to any information in these buckets. You also need accidental edits or deletions to be easily rolled back. Which feature should you enable?",
		"choices": [
			{
				"key": "A",
				"text": "Bucket Lock"
			},
			{
				"key": "B",
				"text": "Object Versioning"
			},
			{
				"key": "C",
				"text": "Object change notification"
			},
			{
				"key": "D",
				"text": "Object Lifecycle Management"
			}
		],
		"correct": "B",
		"explanation": "Cloud Storage Object Versioning preserves an overwritten or deleted live object as a noncurrent version. These versions can be listed, accessed by generation, and restored, providing version history and rollback capability.",
		"learnMore": [{
			"title": "Object Versioning | Cloud Storage | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/storage/docs/object-versioning?hl=en"
		}, {
			"title": "Use versioned objects | Cloud Storage | Google Cloud Documentation",
			"url": "https://docs.cloud.google.com/storage/docs/using-versioned-objects?hl=en"
		}]
	},
	{
		"id": 316,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/316-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your company has several on-premises systems that act as sources for reporting. The data has not been well maintained and has degraded over time.\n\nYou want to follow Google-recommended practices to detect anomalies in your company data. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Upload your files into Cloud Storage. Use Cloud Datalab to explore and clean your data."
			},
			{
				"key": "B",
				"text": "Upload your files into Cloud Storage. Use Cloud Dataprep to explore and clean your data."
			},
			{
				"key": "C",
				"text": "Connect Cloud Datalab to your on-premises systems. Use Cloud Datalab to explore and clean your data."
			},
			{
				"key": "D",
				"text": "Connect Cloud Dataprep to your on-premises systems. Use Cloud Dataprep to explore and clean your data."
			}
		],
		"correct": "B",
		"explanation": "Cloud Dataprep is intended for visually exploring and cleaning data, including detecting data-quality problems, before downstream analysis. Files from on-premises sources should be uploaded to Cloud Storage so they can be prepared in Cloud Dataprep.",
		"learnMore": []
	},
	{
		"id": 317,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/317-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Refer to the Mountkirk Games case study for this question.\n\nYou need to analyze and define the technical architecture for your company’s database workloads, Mountkirk Games. Given the business and technical requirements, what should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Cloud SQL for time series data, and use Cloud Bigtable for historical data queries."
			},
			{
				"key": "B",
				"text": "Use Cloud SQL to replace MySQL, and use Cloud Spanner for historical data queries."
			},
			{
				"key": "C",
				"text": "Use Cloud Bigtable to replace MySQL, and use BigQuery for historical data queries."
			},
			{
				"key": "D",
				"text": "Use Cloud Bigtable for time series data, use Cloud Spanner for transactional data, and use BigQuery for historical data queries."
			}
		],
		"correct": "D",
		"explanation": "Cloud Bigtable is designed for high-throughput, low-latency time-series data. Cloud Spanner provides scalable, strongly consistent ACID transactions for transactional data, and BigQuery is a serverless data warehouse optimized for large-scale historical and analytical queries.",
		"learnMore": [{
			"title": "Bigtable overview",
			"url": "https://docs.cloud.google.com/bigtable/docs/overview"
		}, {
			"title": "Transactions overview — Spanner",
			"url": "https://cloud.google.com/spanner/docs/transactions"
		}]
	},
	{
		"id": 318,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/318-managing-implementation",
		"stem": "Your team runs applications on a Google Kubernetes Engine (GKE) cluster that has a private endpoint. You have configured a Cloud Deploy pipeline, but deployments to the GKE cluster are failing. You need to fix the issue. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use VPC Service Controls with Cloud Build Update the Cloud pipeline to use Cloud Build as its execution environment."
			},
			{
				"key": "B",
				"text": "Create a Cloud Build private pool in the default VPC. Use Cloud Build to deploy the applications to the GKE cluster."
			},
			{
				"key": "C",
				"text": "Create a Cloud Build private pool that is peered with the same VPC network as your GKE cluster. Update the Cloud Deploy pipeline to use this private pool as its execution environment."
			},
			{
				"key": "D",
				"text": "Create a custom target in Cloud Deploy Update the deploy pipeline to use the custom target for the application deployment."
			}
		],
		"correct": "C",
		"explanation": "Deploying to a private GKE cluster through its private endpoint requires a Cloud Build private worker pool with connectivity to the cluster’s VPC network. Cloud Deploy can use that private pool as the target execution environment for its deployment operations; the default worker pool does not provide the required private-network access.",
		"learnMore": [{
			"title": "Deploy to a Google Kubernetes Engine cluster",
			"url": "https://docs.cloud.google.com/deploy/docs/gke-targets"
		}, {
			"title": "Using Cloud Deploy execution environments",
			"url": "https://docs.cloud.google.com/deploy/docs/execution-environment"
		}]
	},
	{
		"id": 319,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/319-managing-implementation",
		"stem": "You need to create a continuous-delivery pipeline for a containerized application on Google Cloud. You want every test to run within the pipeline to improve the quality of your application. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "After the developers push the code to a central repository, trigger Cloud Build to run unit tests. If all unit tests are successful, build the application container and push it to a central registry.2. Trigger Cloud Build to deploy the container to a testing environment and run integration tests and acceptance tests.3. If all tests are successful, deploy the application to the production environment and run the smoke tests."
			},
			{
				"key": "B",
				"text": "After the developers push the code to a central repository, trigger Cloud Build to build the application container. Then run unit tests.2. If unit tests are successful, deploy the container to a testing environment and run integration tests.3. If the integration tests are successful, deploy the container to a production environment and run acceptance tests."
			},
			{
				"key": "C",
				"text": "Automatically run unit tests in a local environment once the code is changed. If all tests are successful, build a container.2. Trigger Cloud Build to deploy the container to a testing environment, and run integration tests and acceptance tests.3. If all tests are successful, tag the code as production ready. Trigger Cloud Build to build and deploy the container to the production environment."
			},
			{
				"key": "D",
				"text": "Run unit tests in the developer's local environment before committing and pushing the code to a central repository.2. After the code is pushed, trigger Cloud Build to build the application container and deploy the container to a testing environment, and run integration tests.3. If the integration tests are successful, deploy the container to your production environment and run acceptance tests."
			}
		],
		"correct": "A",
		"explanation": "A delivery pipeline should gate artifact creation and promotion on automated tests: run unit tests from the committed source, build and publish the container only after they pass, validate that same artifact with integration and acceptance tests in a test environment, and promote it to production only after successful validation. Smoke tests verify the production deployment. Cloud Build triggers can start CI/CD workflows from repository changes, and Cloud Build build configurations can run unit and integration tests as ordered build steps.",
		"learnMore": [{
			"title": "Cloud Build overview",
			"url": "https://docs.cloud.google.com/build/docs/overview?hl=en"
		}, {
			"title": "Cloud Build triggers",
			"url": "https://docs.cloud.google.com/build/docs/triggers"
		}]
	},
	{
		"id": 320,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/320-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You manage a highly distributed hybrid- and multi-cloud IT environment, and your developers depend heavily on Prometheus for their workflows. You need a cloud-based, highly scalable, low-maintenance enterprise solution that supports Prometheus Query Language (PromQL) queries, rapid metric viewing, and effective issue diagnosis. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy a Prometheus operator in your existing Kubernetes and Serverless setup across multi-cloud environments."
			},
			{
				"key": "B",
				"text": "Set up Cloud Monitoring as a single pane of glass across multi-cloud environments."
			},
			{
				"key": "C",
				"text": "Enable Google Cloud Managed Service for Prometheus to monitor and alert on your workloads at scale."
			},
			{
				"key": "D",
				"text": "Build a SaaS-based, Prometheus-compatible solution to display metrics for each cloud in a customizable way."
			}
		],
		"correct": "C",
		"explanation": "Google Cloud Managed Service for Prometheus is a fully managed, globally scalable, hybrid- and multi-cloud Prometheus solution. It supports PromQL, global querying and visualization through Cloud Monitoring or Grafana, and monitoring and alerting without operating Prometheus infrastructure at scale.",
		"learnMore": [{
			"title": "Google Cloud Managed Service for Prometheus overview",
			"url": "https://docs.cloud.google.com/stackdriver/docs/managed-prometheus"
		}, {
			"title": "Query using the Prometheus API or UI",
			"url": "https://docs.cloud.google.com/stackdriver/docs/managed-prometheus/query-api-ui"
		}]
	},
	{
		"id": 321,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/321-ensuring-solution-and-operations-excellence",
		"stem": "For this question, refer to the EHR Healthcare case study. You are a developer on the EHR customer portal team. Your team recently migrated the customer portal application to Google Cloud. Load on the application servers has increased, and the application is now logging many timeout errors. You recently incorporated Pub/Sub into the application architecture, and the application is not logging any Pub/Sub publishing errors. You want to improve publishing latency.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Increase the Pub/Sub Total Timeout retry value."
			},
			{
				"key": "B",
				"text": "Move from a Pub/Sub subscriber pull model to a push model."
			},
			{
				"key": "C",
				"text": "Turn off Pub/Sub message batching."
			},
			{
				"key": "D",
				"text": "Create a backup Pub/Sub message queue."
			}
		],
		"correct": "C",
		"explanation": "Pub/Sub publisher batching improves throughput and efficiency, but it can add latency to individual messages because they wait for a batch to fill. Turning off message batching removes that batching wait. Increasing the total retry timeout is intended to reduce publish timeout failures, while subscription delivery mode and an additional queue do not reduce publisher latency.",
		"learnMore": [{
			"title": "Best practices to publish to a Pub/Sub topic",
			"url": "https://docs.cloud.google.com/pubsub/docs/publish-best-practices"
		}, {
			"title": "Batch messaging",
			"url": "https://docs.cloud.google.com/pubsub/docs/batch-messaging"
		}]
	},
	{
		"id": 322,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/322-ensuring-solution-and-operations-excellence",
		"stem": "For this item, refer to the Altostrat Media case study. Altostrat's development team uses a microservices architecture for its application. You need to choose the most appropriate testing approach to ensure that individual microservices operate correctly in isolation. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Run unit testing."
			},
			{
				"key": "B",
				"text": "Use load testing."
			},
			{
				"key": "C",
				"text": "Perform end-to-end testing."
			},
			{
				"key": "D",
				"text": "Execute integration testing"
			}
		],
		"correct": "A",
		"explanation": "Unit testing verifies the behavior of an individual microservice or its code units independently of other services and external dependencies. Load testing assesses performance under demand, whereas integration and end-to-end testing validate interactions across components or complete workflows. Google Cloud recommends unit tests for the bulk of testing because they execute quickly and are generally straightforward to maintain.",
		"learnMore": [{
			"title": "Patterns for scalable and resilient apps | Google Cloud Architecture Center",
			"url": "https://docs.cloud.google.com/architecture/scalable-and-resilient-apps"
		}]
	},
	{
		"id": 323,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/323-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your applications will write their logs to BigQuery for analysis. Each application must have its own table, and any logs older than 45 days must be deleted.\n\nYou want to optimize storage and follow Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure the expiration time for your tables at 45 days"
			},
			{
				"key": "B",
				"text": "Make the tables time-partitioned, and configure the partition expiration at 45 days"
			},
			{
				"key": "C",
				"text": "Rely on BigQuery's default behavior to prune application logs older than 45 days"
			},
			{
				"key": "D",
				"text": "Create a script that uses the BigQuery command line tool (bq) to remove records older than 45 days"
			}
		],
		"correct": "B",
		"explanation": "Time-partitioned BigQuery tables improve query performance and cost control by limiting scans to relevant partitions. Setting a 45-day partition expiration automatically deletes expired log partitions without deleting the application table itself, which enforces the required retention period while optimizing storage.",
		"learnMore": [{
			"title": "Optimize storage for query performance",
			"url": "https://cloud.google.com/bigquery/docs/best-practices-storage"
		}, {
			"title": "Introduction to partitioned tables",
			"url": "https://cloud.google.com/bigquery/docs/partitioned-tables"
		}]
	},
	{
		"id": 324,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/324-ensuring-solution-and-operations-excellence",
		"stem": "Your company runs an application as a Deployment in a Google Kubernetes Engine (GKE) cluster. During rolling deployments of new application versions, the team has caused outages. The outages are rooted in misconfigured parameters used only in production. You want to add preventive controls to the platform to avoid outages. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure liveness and readiness probes in the Pod specification."
			},
			{
				"key": "B",
				"text": "Configure health checks on the managed instance group."
			},
			{
				"key": "C",
				"text": "Create a Scheduled Task to check whether the application is available."
			},
			{
				"key": "D",
				"text": "Configure an uptime alert in Cloud Monitoring."
			}
		],
		"correct": "A",
		"explanation": "A readiness probe determines whether a container is ready to serve traffic, so a newly rolled-out Pod with an invalid production-only configuration is not treated as ready or used to replace healthy capacity. A liveness probe detects an unhealthy container and causes Kubernetes to restart it. Together, these Pod-specification probes provide preventive rollout health controls; scheduled checks and monitoring alerts detect problems only after they occur, while managed instance group health checks do not govern Deployment Pod readiness.",
		"learnMore": [{
			"title": "About GKE Ingress routing and security",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/ingress-routing-security"
		}, {
			"title": "Ensure workloads are disruption-ready",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/workload-disruption-readiness"
		}]
	},
	{
		"id": 325,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/325-designing-and-planning-a-cloud-solution-architecture",
		"stem": "A development manager is creating a new application. He asks you to review his requirements and determine which cloud technologies can meet them. The application must:\n\nBe built on open-source technology to enable cloud portability.\n\nDynamically scale compute capacity according to demand.\n\nSupport continuous software delivery.\n\nRun multiple isolated copies of the same application stack.\n\nDeploy application bundles with dynamic templates.\n\nRoute network traffic to particular services based on URL.\n\nWhich combination of technologies will satisfy all of these requirements?",
		"choices": [
			{
				"key": "A",
				"text": "Google Kubernetes Engine, Jenkins, and Helm"
			},
			{
				"key": "B",
				"text": "Google Kubernetes Engine and Cloud Load Balancing"
			},
			{
				"key": "C",
				"text": "Google Kubernetes Engine and Cloud Deployment Manager"
			},
			{
				"key": "D",
				"text": "Google Kubernetes Engine, Jenkins, and Cloud Load Balancing"
			}
		],
		"correct": "A",
		"explanation": "Google Kubernetes Engine uses Kubernetes, an open-source platform that supports portable deployments, scaling, workload isolation through namespaces, and URL-based service routing through Ingress. Jenkins Pipeline supports continuous-delivery pipelines. Helm charts package Kubernetes applications and render parameterized templates into Kubernetes manifests, enabling dynamic application-bundle deployments.",
		"learnMore": [{
			"title": "What is Kubernetes?",
			"url": "https://cloud.google.com/learn/what-is-kubernetes"
		}, {
			"title": "GKE Ingress for Application Load Balancers",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/concepts/ingress"
		}]
	},
	{
		"id": 326,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/326-ensuring-solution-and-operations-excellence",
		"stem": "An application development team asks you for advice. They plan to develop and deploy an HTTP(S) API in Go. The API will experience a highly unpredictable workload and must stay reliable during traffic peaks. They want to minimize operational overhead for this application. Which approach should you recommend?",
		"choices": [
			{
				"key": "A",
				"text": "Develop the application with containers, and deploy to Google Kubernetes Engine."
			},
			{
				"key": "B",
				"text": "Develop the application for App Engine standard environment."
			},
			{
				"key": "C",
				"text": "Use a Managed Instance Group when deploying to Compute Engine."
			},
			{
				"key": "D",
				"text": "Develop the application for App Engine flexible environment, using a custom runtime."
			}
		],
		"correct": "B",
		"explanation": "App Engine standard environment is a fully managed platform for Go web services. It provides automatic scaling, creating instances as needed for incoming load while avoiding the cluster or virtual-machine management required by Google Kubernetes Engine or Compute Engine managed instance groups. A custom flexible-environment runtime is not needed for Go.",
		"learnMore": [{
			"title": "Defining runtime settings for Go in App Engine standard",
			"url": "https://cloud.google.com/appengine/docs/standard/go/configuring-your-app-with-app-yaml"
		}, {
			"title": "App Engine standard automatic scaling",
			"url": "https://cloud.google.com/appengine/docs/standard/managed-vms"
		}]
	},
	{
		"id": 327,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/327-designing-for-security-and-compliance",
		"stem": "You work for an institution that handles medical data and are migrating several workloads to Google Cloud. Company policies mandate that all workloads run on physically separate hardware, with workloads from different clients also kept separate. You created a sole-tenant node group and added one node for every client. You need to deploy the workloads on these dedicated hosts. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Add the node group name as a network tag when creating Compute Engine instances in order to host each workload on the correct node group."
			},
			{
				"key": "B",
				"text": "Add the node name as a network tag when creating Compute Engine instances in order to host each workload on the correct node."
			},
			{
				"key": "C",
				"text": "Use node affinity labels based on the node group name when creating Compute Engine instances in order to host each workload on the correct node group."
			},
			{
				"key": "D",
				"text": "Use node affinity labels based on the node name when creating Compute Engine instances in order to host each workload on the correct node."
			}
		],
		"correct": "D",
		"explanation": "A sole-tenant node group can contain multiple physical nodes. To ensure that workloads belonging to different clients are not co-located, each workload must be scheduled to its assigned individual node. Compute Engine uses node affinity for sole-tenant VM placement; network tags do not control host placement.",
		"learnMore": [{
			"title": "Provision VMs on sole-tenant nodes",
			"url": "https://cloud.google.com/compute/docs/nodes/provisioning-sole-tenant-vms"
		}, {
			"title": "Sole-tenancy overview",
			"url": "https://cloud.google.com/compute/docs/nodes/sole-tenant-nodes"
		}]
	},
	{
		"id": 328,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/328-designing-for-security-and-compliance",
		"stem": "Your company is rapidly deploying containerized microservices to Google Kubernetes Engine (GKE) through a robust CI/CD pipeline. Security is a top priority, and you need a comprehensive, efficient strategy to prevent container image vulnerabilities from reaching the GKE production environment. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Review the security reports generated by Artifact Analysis for each container image before deployment to GKE."
			},
			{
				"key": "B",
				"text": "Incorporate vulnerability scanning before building container images, and use Google-maintained base images for your container deployments."
			},
			{
				"key": "C",
				"text": "Enable Artifact Analysis for the container images, and stop deployment if critical vulnerabilities are found."
			},
			{
				"key": "D",
				"text": "Use a custom security policy within your container image that restricts access to specific network ports and resources."
			},
			{
				"key": "E",
				"text": "Enable Shielded GKE Nodes on the production cluster to automatically block the execution of container images with known vulnerabilities."
			}
		],
		"correct": "AC",
		"explanation": "Artifact Analysis automatically scans container images when they are pushed to Artifact Registry and continuously updates their vulnerability metadata. Reviewing those findings before promotion and making the CI/CD deployment gate fail when critical vulnerabilities are detected prevents known-vulnerable images from reaching production. Shielded GKE Nodes provide node identity and integrity protections; they do not enforce container image vulnerability blocking.",
		"learnMore": [{
			"title": "Container scanning overview | Artifact Analysis",
			"url": "https://docs.cloud.google.com/artifact-analysis/docs/container-scanning-overview"
		}, {
			"title": "Using Shielded GKE Nodes | GKE security",
			"url": "https://docs.cloud.google.com/kubernetes-engine/docs/how-to/shielded-gke-nodes"
		}]
	},
	{
		"id": 329,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/329-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company has recently acquired another company, and you have been asked to integrate its existing Google Cloud environment with your company’s data center. During the investigation, you find that some RFC 1918 IP ranges used in the acquired company’s Virtual Private Cloud (VPC) overlap with IP space in your data center. What should you do to enable connectivity and ensure that no routing conflicts occur when the connection is established?",
		"choices": [
			{
				"key": "A",
				"text": "Create a Cloud VPN connection from the new VPC to the data center, create a Cloud Router, and apply new IP addresses so there is no overlapping IP space."
			},
			{
				"key": "B",
				"text": "Create a Cloud VPN connection from the new VPC to the data center, and create a Cloud NAT instance to perform NAT on the overlapping IP space."
			},
			{
				"key": "C",
				"text": "Create a Cloud VPN connection from the new VPC to the data center, create a Cloud Router, and apply a custom route advertisement to block the overlapping IP space."
			},
			{
				"key": "D",
				"text": "Create a Cloud VPN connection from the new VPC to the data center, and apply a firewall rule that blocks the overlapping IP space."
			}
		],
		"correct": "A",
		"explanation": "Hybrid connectivity requires non-overlapping VPC and on-premises IP address spaces for traffic to route correctly. A Cloud VPN with Cloud Router provides the connectivity and dynamic route exchange, while assigning new, non-overlapping VPC addresses removes the route ambiguity. Blocking advertisements or traffic does not make the overlapping destinations uniquely routable.",
		"learnMore": [{
			"title": "Cloud Interconnect overview",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/overview"
		}, {
			"title": "Cloud Router documentation",
			"url": "https://docs.cloud.google.com/network-connectivity/docs/router"
		}]
	},
	{
		"id": 330,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/330-designing-for-security-and-compliance",
		"stem": "You are designing a mobile chat application and want to ensure that people cannot spoof chat messages by demonstrating that a message was sent by a particular user.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Tag messages client side with the originating user identifier and the destination user."
			},
			{
				"key": "B",
				"text": "Encrypt the message client side using block-based encryption with a shared key."
			},
			{
				"key": "C",
				"text": "Use public key infrastructure (PKI) to encrypt the message client side using the originating user's private key."
			},
			{
				"key": "D",
				"text": "Use a trusted certificate authority to enable SSL connectivity between the client application and the server."
			}
		],
		"correct": "C",
		"explanation": "PKI supports digital signatures: the originating user applies their private key to authenticate a message, and recipients verify it with that user’s public key. This provides cryptographic proof of the sender’s identity and makes impersonation substantially harder.",
		"learnMore": []
	},
	{
		"id": 331,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/331-designing-for-security-and-compliance",
		"stem": "You are designing a data warehouse on Google Cloud and need to store sensitive data in BigQuery. Your company requires that the encryption keys be generated outside Google Cloud. You need to implement a solution. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Generate a new key in Cloud Key Management Service (Cloud KMS). Store all data in Cloud Storage using the customer-managed key option and select the created key. Set up a Dataflow pipeline to decrypt the data and to store it in a new BigQuery dataset."
			},
			{
				"key": "B",
				"text": "Generate a new key in Cloud KMS. Create a dataset in BigQuery using the customer-managed key option and select the created key."
			},
			{
				"key": "C",
				"text": "Import a key in Cloud KMS. Store all data in Cloud Storage using the customer-managed key option and select the created key. Set up a Dataflow pipeline to decrypt the data and to store it in a new BigQuery dataset."
			},
			{
				"key": "D",
				"text": "Import a key in Cloud KMS. Create a dataset in BigQuery using the customer-supplied key option and select the created key."
			}
		],
		"correct": "C",
		"explanation": "Cloud KMS supports importing cryptographic key material generated outside Google Cloud, allowing it to be used as a customer-managed encryption key. BigQuery does not support customer-supplied encryption keys (CSEK); its supported customer-controlled encryption approach uses Cloud KMS customer-managed encryption keys (CMEK).",
		"learnMore": [{
			"title": "Customer-managed Cloud KMS keys for BigQuery",
			"url": "https://docs.cloud.google.com/bigquery/docs/customer-managed-encryption"
		}, {
			"title": "Customer-managed encryption keys (CMEK)",
			"url": "https://docs.cloud.google.com/kms/docs/cmek"
		}]
	},
	{
		"id": 332,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/332-designing-for-security-and-compliance",
		"stem": "You work for a financial institution that stores mortgage loan approval documents in Cloud Storage. Any modification to these approval documents must be uploaded as a separate approval file. You need to ensure that these documents cannot be deleted or overwritten for the next 5 years. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a retention policy on the bucket for the duration of 5 years. Create a lock on the retention policy."
			},
			{
				"key": "B",
				"text": "Create a retention policy organizational constraint constraints/storage.retentionPolicySeconds at the organization level. Set the duration to 5 years."
			},
			{
				"key": "C",
				"text": "Use a customer-managed key for the encryption of the bucket. Rotate the key after 5 years."
			},
			{
				"key": "D",
				"text": "Create a retention policy organizational constraint constraints/storage.retentionPolicySeconds at the project level. Set the duration to 5 years."
			}
		],
		"correct": "A",
		"explanation": "A Cloud Storage bucket retention policy requires all objects in the bucket to be retained for the configured period and prevents deletion or replacement before that period expires. Locking the policy permanently prevents it from being removed or shortened, providing immutable five-year retention.",
		"learnMore": [{
			"title": "Bucket Lock | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/bucket-lock"
		}, {
			"title": "Use and lock retention policies | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/using-bucket-lock?hl=en"
		}]
	},
	{
		"id": 333,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/333-designing-for-security-and-compliance",
		"stem": "You want your operations team to store logs from every production project in your Organization, while excluding logs from other projects. All production projects reside in a folder. You need to ensure that logs from both existing and new production projects are automatically captured. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create an aggregated export on the Production folder. Set the log sink to be a Cloud Storage bucket in an operations project."
			},
			{
				"key": "B",
				"text": "Create an aggregated export on the Organization resource. Set the log sink to be a Cloud Storage bucket in an operations project."
			},
			{
				"key": "C",
				"text": "Create log exports in the production projects. Set the log sinks to be a Cloud Storage bucket in an operations project."
			},
			{
				"key": "D",
				"text": "Create log exports in the production projects. Set the log sinks to be BigQuery datasets in the production projects, and grant IAM access to the operations team to run queries on the datasets."
			}
		],
		"correct": "A",
		"explanation": "A folder-level aggregated log sink routes log entries from the folder and all of its child resources, so it centrally captures logs from the existing production projects and projects subsequently created in that folder. Cloud Storage is a supported destination for an aggregated sink and can be located in an operations project.",
		"learnMore": [{
			"title": "Collate and route organization- and folder-level logs to supported destinations",
			"url": "https://cloud.google.com/logging/docs/export/aggregated_sinks"
		}, {
			"title": "Aggregated sinks overview",
			"url": "https://cloud.google.com/logging/docs/export/aggregated_sinks_overview"
		}]
	},
	{
		"id": 334,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/334-ensuring-solution-and-operations-excellence",
		"stem": "You are deploying a critical application with a stateless, containerized frontend on Cloud Run and a Cloud SQL for PostgreSQL backend. The application has unpredictable traffic spikes, and the business requires that a failed deployment can be rolled back immediately to the last known-good state. You need to use a deployment strategy consistent with Site Reliability Engineering (SRE) principles for both application code and database-schema updates while meeting the business requirements. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Package the database schema migration script within the container to be executed on every container startup before the application process begins."
			},
			{
				"key": "B",
				"text": "Configure the CI/CD pipeline to use the :latest container tag for deployments, with database schema changes applied manually as needed."
			},
			{
				"key": "C",
				"text": "Separate CI/CD pipelines for database schema migrations from application deployments. When deploying a new Cloud Run revision, use gradual traffic split."
			},
			{
				"key": "D",
				"text": "Use a single CI/CD pipeline that first applies database schema changes and then deploys the new Cloud Run revision."
			}
		],
		"correct": "C",
		"explanation": "Separate database-schema migrations from application deployments so migrations are controlled and can be made backward-compatible with both the new and previously serving application versions. Cloud Run traffic splitting enables a gradual rollout of a new revision while retaining traffic on the known-good revision; traffic can be shifted back to that prior revision immediately if the rollout fails.",
		"learnMore": [{
			"title": "Cloud Run rollbacks, gradual rollouts, and traffic migration",
			"url": "https://cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration"
		}]
	},
	{
		"id": 335,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/335-ensuring-solution-and-operations-excellence",
		"stem": "Refer to the TerramEarth case study for this question.\n\nTerramEarth has a legacy web application that cannot be migrated to the cloud. However, you still want to create a cloud-native way to monitor the application. If the application becomes unavailable, you want the URL to point to a \"Site is unavailable\" page as quickly as possible. You also want the Ops team to receive a notification about the issue. You need to create a reliable solution at minimum cost. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a scheduled job in Cloud Run to invoke a container every minute. The container will check the application URL. If the application is down, switch the URL to the \"Site is unavailable\" page, and notify the Ops team."
			},
			{
				"key": "B",
				"text": "Create a cron job on a Compute Engine VM that runs every minute. The cron job invokes a Python program to check the application URL. If the application is down, switch the URL to the \"Site is unavailable\" page, and notify the Ops team."
			},
			{
				"key": "C",
				"text": "Create a Cloud Monitoring uptime check to validate the application URL. If it fails, put a message in a Pub/Sub queue that triggers a Cloud Function to switch the URL to the \"Site is unavailable\" page, and notify the Ops team."
			},
			{
				"key": "D",
				"text": "Use Cloud Error Reporting to check the application URL. If the application is down, switch the URL to the \"Site is unavailable\" page, and notify the Ops team."
			}
		],
		"correct": "C",
		"explanation": "Cloud Monitoring uptime checks test the availability of an internet-accessible URL, and an alerting policy can notify through a Pub/Sub notification channel when the check fails. A Pub/Sub-triggered Cloud Function can perform the URL failover action and notify the Ops team. This uses managed, event-driven services without maintaining a VM or polling container. Cloud Error Reporting is for collecting and analyzing reported application errors, not for checking whether an external URL is reachable.",
		"learnMore": [{
			"title": "Create alerting policies for uptime checks",
			"url": "https://cloud.google.com/monitoring/uptime-checks/uptime-alerting-policies"
		}, {
			"title": "Create and manage notification channels",
			"url": "https://docs.cloud.google.com/monitoring/support/notification-options"
		}]
	},
	{
		"id": 336,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/336-designing-for-security-and-compliance",
		"stem": "A company runs an application across multiple Compute Engine instances and generates 1 TB of logs each day. For compliance, the logs must be retained for at least two years. They must remain available for active querying for 30 days; afterward, they only need to be retained for audit purposes. You want to implement a compliant, cost-minimizing storage solution that follows Google-recommended practices. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Install the Ops Agent on all instances. 2. Create a sink to export logs into a regional Cloud Storage bucket. 3. Create an Object Lifecycle rule to move files into a Coldline Cloud Storage bucket after one month. 4. Configure a retention policy at the bucket level using bucket lock."
			},
			{
				"key": "B",
				"text": "Write a daily cron job, running on all instances, that uploads logs into a Cloud Storage bucket. 2. Create a sink to export logs into a regional Cloud Storage bucket. 3. Create an Object Lifecycle rule to move files into a Coldline Cloud Storage bucket after one month."
			},
			{
				"key": "C",
				"text": "Install the Ops Agent on all instances. 2. Create a sink to export logs into a partitioned BigQuery table. 3. Set a time_partitioning_expiration of 30 days."
			},
			{
				"key": "D",
				"text": "Create a daily cron job, running on all instances, that uploads logs into a partitioned BigQuery table. 2. Set a time_partitioning_expiration of 30 days."
			}
		],
		"correct": "A",
		"explanation": "Cloud Logging can collect the instance logs and route them through a sink to Cloud Storage. Cloud Storage Object Lifecycle Management can transition older objects to the lower-cost Coldline class after the 30-day active-query period. A bucket retention policy, locked with Bucket Lock, makes objects undeletable or unreplaceable until the configured retention period has elapsed, supporting the two-year compliance requirement.",
		"learnMore": [{
			"title": "Route log entries | Cloud Logging",
			"url": "https://docs.cloud.google.com/logging/docs/routing/overview"
		}, {
			"title": "Object Lifecycle Management | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/lifecycle"
		}]
	},
	{
		"id": 337,
		"status": "Retired",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/337-designing-and-planning-a-cloud-solution-architecture",
		"stem": "For this question, refer to the TerramEarth case study. You must design a new architecture to ingest data from the 200,000 vehicles connected to a cellular network. You want to follow Google-recommended practices.\n\nConsidering the technical requirements, which components should you use to ingest the data?",
		"choices": [
			{
				"key": "A",
				"text": "Google Kubernetes Engine with an SSL Ingress"
			},
			{
				"key": "B",
				"text": "Cloud IoT Core with public/private key pairs"
			},
			{
				"key": "C",
				"text": "Compute Engine with project-wide SSH keys"
			},
			{
				"key": "D",
				"text": "Compute Engine with specific SSH keys"
			}
		],
		"correct": "B",
		"explanation": "Cloud IoT Core, designed for connecting large-scale IoT device fleets, provided per-device asymmetric public/private key authentication over TLS 1.2—the secure standard for ingesting telemetry from 200,000 vehicles. While Cloud IoT Core reached end-of-life in August 2023, it remains the historically correct answer for this architecture case study.",
		"learnMore": []
	},
	{
		"id": 338,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/338-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are launching a data fabric service on Google Cloud in ten weeks and must move 2 petabytes of historical data from your on-premises data center to Google Cloud. You want to transfer the data securely with low latency. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a 1 Gbps VPN connection between your data center and Google Cloud. Use Storage Transfer Service to transfer the data."
			},
			{
				"key": "B",
				"text": "Request Transfer Appliances from Google Cloud. Transfer the data using the appliances."
			},
			{
				"key": "C",
				"text": "Create a 1 Gbps connection using direct interconnect. Use the Storage Transfer Service for on-premises data to transfer the data."
			},
			{
				"key": "D",
				"text": "Export the data to portable disks and send the disks to Google Cloud for data import."
			}
		],
		"correct": "B",
		"explanation": "A Transfer Appliance is a high-capacity Google-managed storage device for securely transferring large data volumes to Cloud Storage. It is intended for petabyte-scale migrations and avoids the time constraint imposed by a 1 Gbps network link; even with continuous ideal throughput, 1 Gbps cannot carry 2 PB in ten weeks.",
		"learnMore": [{
			"title": "Transfer Appliance overview",
			"url": "https://docs.cloud.google.com/transfer-appliance/docs/4.0/overview"
		}, {
			"title": "Storage Transfer Service overview",
			"url": "https://docs.cloud.google.com/storage-transfer/docs/overview"
		}]
	},
	{
		"id": 339,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/339-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "A company operates several databases on a single MySQL instance. It needs to back up a particular database at regular intervals. Backup operations must finish as quickly as possible and must not affect disk performance.\n\nHow should the storage be configured?",
		"choices": [
			{
				"key": "A",
				"text": "Configure a cron job to use the gcloud tool to take regular backups using persistent disk snapshots."
			},
			{
				"key": "B",
				"text": "Mount a Local SSD volume as the backup location. After the backup is complete, use gsutil to move the backup to Google Cloud Storage."
			},
			{
				"key": "C",
				"text": "Use gcsfise to mount a Google Cloud Storage bucket as a volume directly on the instance and write backups to the mounted location using mysqldump."
			},
			{
				"key": "D",
				"text": "Mount additional persistent disk volumes onto each virtual machine (VM) instance in a RAID10 array and use LVM to create snapshots to send to Cloud Storage"
			}
		],
		"correct": "C",
		"explanation": "Cloud Storage FUSE mounts a Cloud Storage bucket as a local filesystem path and supports writing objects through standard filesystem operations. Directing mysqldump output to that mount stores the selected database backup in Cloud Storage without first creating the backup on a local persistent disk or Local SSD, avoiding backup-related local disk performance impact.",
		"learnMore": [{
			"title": "Cloud Storage FUSE overview",
			"url": "https://docs.cloud.google.com/storage/docs/cloud-storage-fuse/overview"
		}, {
			"title": "Mount Cloud Storage buckets by using Cloud Storage FUSE",
			"url": "https://docs.cloud.google.com/storage/docs/cloud-storage-fuse/mount-bucket?hl=en"
		}]
	},
	{
		"id": 340,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/340-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are deploying the infrastructure for a web service on Google Cloud. The web service must receive and store data from 500,000 requests per second. The data will later be queried in real time using exact matches on a known set of attributes. There will be intervals when the web service receives no requests. The business wants to minimize costs. Which web service platform and database should you use for the application?",
		"choices": [
			{
				"key": "A",
				"text": "Cloud Run and BigQuery"
			},
			{
				"key": "B",
				"text": "Cloud Run and Cloud Bigtable"
			},
			{
				"key": "C",
				"text": "A Compute Engine autoscaling managed instance group and BigQuery"
			},
			{
				"key": "D",
				"text": "A Compute Engine autoscaling managed instance group and Cloud Bigtable"
			}
		],
		"correct": "B",
		"explanation": "Cloud Bigtable supports high read and write throughput with low latency and is suited to large-scale, single-keyed data, making it appropriate for real-time exact-match queries when the known attributes are represented by the row key. Cloud Run automatically scales to meet incoming traffic and scales to zero when there are no requests, avoiding charges for idle service instances under request-based billing.",
		"learnMore": [{
			"title": "Cloud Run overview",
			"url": "https://docs.cloud.google.com/run/docs/overview/what-is-cloud-run"
		}, {
			"title": "Bigtable overview",
			"url": "https://docs.cloud.google.com/bigtable/docs/overview"
		}]
	},
	{
		"id": 341,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/341-designing-and-planning-a-cloud-solution-architecture",
		"stem": "For this question, refer to the KnightMotives Automotive case study. As part of its cloud strategy, KnightMotives wants to migrate its virtual machines (VMs) to Google Cloud. The VMs host applications, database instances, and file servers. In the future, KnightMotives plans to modernize its landscape by adopting cloud-native technologies on Google Cloud. During modernization, minimal latency and operational overhead between the old and new landscapes will be crucial. You need to design the cloud architecture for the VM environment on Google Cloud while ensuring that a future modernization path will meet the technical requirements. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a Shared Virtual Private Cloud (VPC). and migrate the VMs to Compute Engine in a new project. During modernization, deploy each modernized workload in a dedicated Google Cloud project with its own VPC. Connect the two VPCs via an on-premises VPN."
			},
			{
				"key": "B",
				"text": "Create a Shared Virtual Private Cloud (VPC). Migrate the VMs to Compute Engine in a new project. During modernization, deploy each modernized workload in a dedicated Google Cloud project using the Shared VPC."
			},
			{
				"key": "C",
				"text": "Create a single private cloud on Google Cloud VMware Engine. Migrate the VMs using VMware HCX. During modernization, deploy the modernized workloads in a single Google Cloud project using a single VPC."
			},
			{
				"key": "D",
				"text": "Create a single private cloud on Google Cloud VMware Engine. Migrate the VMs using VMware HCX. During modernization, deploy each modernized workload in a dedicated Google Cloud project with its own VPC."
			}
		],
		"correct": "B",
		"explanation": "Shared VPC enables resources in multiple service projects to use a common VPC network and communicate efficiently through internal IP addresses, while network administration, routes, and firewall policies remain centrally managed. Migrating the existing VMs to Compute Engine establishes a direct Google Cloud platform, and placing each modernized workload in its own service project on the same Shared VPC preserves project-level isolation without introducing separate-VPC VPN connectivity, associated latency, or additional operational overhead.",
		"learnMore": [{
			"title": "Shared VPC",
			"url": "https://cloud.google.com/vpc/docs/shared-vpc"
		}, {
			"title": "Migrate to Virtual Machines",
			"url": "https://cloud.google.com/products/cloud-migration/virtual-machines"
		}]
	},
	{
		"id": 342,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/342-ensuring-solution-and-operations-excellence",
		"stem": "Your development team installed a new Linux kernel module on the batch servers in Google Compute Engine (GCE) virtual machines (VMs) to accelerate the nightly batch process. Two days after installation, 50% of the batch servers failed their nightly batch run. You want to gather failure details to send back to the development team.\n\nWhich three actions should you take?",
		"choices": [
			{
				"key": "A",
				"text": "Use Cloud Logging to search for the module log entries"
			},
			{
				"key": "B",
				"text": "Read the debug GCE Activity log using the API or Cloud Console"
			},
			{
				"key": "C",
				"text": "Use gcloud or Cloud Console to connect to the serial console and observe the logs"
			},
			{
				"key": "D",
				"text": "Identify whether a live migration event of the failed server occurred, using in the activity log"
			},
			{
				"key": "E",
				"text": "Adjust the Cloud Monitoring timeline to match the failure time, and observe the batch server metrics"
			},
			{
				"key": "F",
				"text": "Export a debug VM into an image, and run the image on a local server where kernel log messages will be displayed on the native screen"
			}
		],
		"correct": "ACE",
		"explanation": "Cloud Logging can be searched for guest and application log entries associated with the kernel module and failed batch process. Compute Engine serial-console output provides low-level operating-system output useful for diagnosing kernel, boot, and crash-related issues. Cloud Monitoring metrics aligned to the failure time help correlate resource behavior and identify patterns across the affected VMs. These sources directly provide guest-level diagnostic evidence for a kernel-module-related workload failure.",
		"learnMore": [{
			"title": "View logs by using the Logs Explorer",
			"url": "https://cloud.google.com/logging/docs/view/overview"
		}, {
			"title": "Viewing serial port output",
			"url": "https://cloud.google.com/compute/docs/troubleshooting/viewing-serial-port-output"
		}]
	},
	{
		"id": 343,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/343-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "You are developing a migration plan to move your organization’s infrastructure from on-premises to Google Cloud. You want to understand and manage costs effectively once the migration is complete. Which strategies should be included in the migration plan?",
		"choices": [
			{
				"key": "A",
				"text": "Enable Backup and DR Service."
			},
			{
				"key": "B",
				"text": "Configure labels and tags for the resources provisioned in Google Cloud."
			},
			{
				"key": "C",
				"text": "Create a Cloud Scheduler job to export billing data to Cloud SQL."
			},
			{
				"key": "D",
				"text": "Create service alerts using Cloud Monitoring."
			},
			{
				"key": "E",
				"text": "Adopt infrastructure as code (IaC) for the cloud resources."
			}
		],
		"correct": "BE",
		"explanation": "Resource labels support granular cost allocation: their information is sent to Cloud Billing so charges can be broken down, filtered, and analyzed by labels such as cost center, team, or environment. Infrastructure as code automates consistent resource management and makes it easier to remove or stop unneeded resources and environments, which helps control cloud spending.",
		"learnMore": [{
			"title": "Labels overview",
			"url": "https://cloud.google.com/resource-manager/docs/labels-overview"
		}, {
			"title": "What is Infrastructure as Code (IaC)?",
			"url": "https://cloud.google.com/discover/what-is-infrastructure-as-code"
		}]
	},
	{
		"id": 344,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/344-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company is designing a data lake on Google Cloud and wants to build different ingestion pipelines to collect unstructured data from multiple sources.\n\nAfter the data is stored in Google Cloud, it will be processed by several data pipelines to build a recommendation engine for website end users. The structure of data retrieved from the source systems can change at any time. The data must be stored exactly as retrieved so it can be reprocessed if its structure is incompatible with the current processing pipelines. You need to design an architecture that supports this use case after retrieving the data. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Send the data through the processing pipeline, and then store the processed data in a BigQuery table for reprocessing."
			},
			{
				"key": "B",
				"text": "Store the data in a BigQuery table. Design the processing pipelines to retrieve the data from the table."
			},
			{
				"key": "C",
				"text": "Send the data through the processing pipeline, and then store the processed data in a Cloud Storage bucket for reprocessing."
			},
			{
				"key": "D",
				"text": "Store the data in a Cloud Storage bucket. Design the processing pipelines to retrieve the data from the bucket."
			}
		],
		"correct": "D",
		"explanation": "Cloud Storage is the appropriate raw landing zone for a data lake because it stores data in its native, full-fidelity form without requiring a predefined schema. Keeping the original unstructured objects in Cloud Storage before processing preserves them for reprocessing when source schemas change. BigQuery is optimized for analytical tables, and loading data into it converts it to BigQuery's columnar storage format rather than retaining the original retrieved objects.",
		"learnMore": [{
			"title": "What is a Data Lake?",
			"url": "https://cloud.google.com/learn/what-is-a-data-lake"
		}, {
			"title": "Loading JSON data from Cloud Storage",
			"url": "https://docs.cloud.google.com/bigquery/docs/loading-data-cloud-storage-json?hl=en"
		}]
	},
	{
		"id": 345,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/345-designing-and-planning-a-cloud-solution-architecture",
		"stem": "You are designing an application intended for use only during business hours. For the minimum viable product release, you want to use a managed product that automatically scales to zero so that you do not incur costs when there is no activity.\n\nWhich primary compute resource should you select?",
		"choices": [
			{
				"key": "A",
				"text": "Cloud Run functions"
			},
			{
				"key": "B",
				"text": "Compute Engine"
			},
			{
				"key": "C",
				"text": "Google Kubernetes Engine"
			},
			{
				"key": "D",
				"text": "AppEngine flexible environment"
			}
		],
		"correct": "A",
		"explanation": "Cloud Run functions provides managed serverless compute that automatically scales in response to events and can have no running instances while idle, avoiding charges for provisioned application compute during periods with no activity. Compute Engine, Google Kubernetes Engine, and the App Engine flexible environment rely on provisioned VM-based capacity rather than this scale-to-zero serverless model.",
		"learnMore": [{
			"title": "Cloud Run functions documentation",
			"url": "https://docs.cloud.google.com/functions/docs?hl=en"
		}, {
			"title": "Cloud Run functions quotas and scalability",
			"url": "https://docs.cloud.google.com/functions/quotas"
		}]
	},
	{
		"id": 346,
		"status": "Verified",
		"topic": "Managing and provisioning a cloud solution infrastructure",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/346-managing-and-provisioning-a-cloud-solution-infrastructure",
		"stem": "Company overview –\n\nEHR Healthcare is a leading provider of electronic health record software to the medical industry. It provides its software as a service to multinational medical offices, hospitals, and insurance providers.\n\nSolution concept –\n\nDue to rapid changes in the healthcare and insurance industry, EHR Healthcare's business has grown exponentially year over year. It needs to scale its environment, adapt its disaster-recovery plan, and roll out new continuous-deployment capabilities to update software quickly. Google Cloud was selected to replace its current colocation facilities.\n\nExisting technical environment –\n\nEHR's software is currently hosted in multiple colocation facilities. The lease on one data center is about to expire.\n\nCustomer-facing applications are web-based, and many have recently been containerized to run on a group of Kubernetes clusters. Data is stored in a mixture of relational and NoSQL databases (MySQL, MS SQL Server, Redis, and MongoDB).\n\nEHR hosts several legacy file- and API-based integrations with insurance providers on-premises. These systems are scheduled to be replaced over the next several years. There is no plan to upgrade or move these systems at this time.\n\nUsers are managed through Microsoft Active Directory. Monitoring is currently performed via various open-source tools. Alerts are sent by email and are often ignored.\n\nBusiness requirements –\n\nOnboard new insurance providers as quickly as possible.\n\nProvide a minimum 99.9% availability for all customer-facing systems.\n\nProvide centralized visibility and proactive action on system performance and usage.\n\nIncrease the ability to provide insights into healthcare trends.\n\nReduce latency to all customers.\n\nMaintain regulatory compliance.\n\nDecrease infrastructure-administration costs.\n\nMake predictions and generate reports on industry trends based on provider data.\n\nTechnical requirements –\n\nMaintain legacy interfaces to insurance providers with connectivity to both on-premises systems and cloud providers.\n\nProvide a consistent way to manage container-based customer-facing applications.\n\nProvide a secure, high-performance connection between on-premises systems and Google Cloud.\n\nProvide consistent logging, log retention, monitoring, and alerting capabilities.\n\nMaintain and manage multiple container-based environments.\n\nDynamically scale and provision new environments.\n\nCreate interfaces to ingest and process data from new providers.\n\nExecutive statement –\n\nOur on-premises strategy has worked for years but has required a major investment of time and money in training our team on distinctly different systems, managing similar but separate environments, and responding to outages. Many of these outages have resulted from misconfigured systems, inadequate capacity to manage traffic spikes, and inconsistent monitoring practices. We want to use Google Cloud to leverage a scalable, resilient platform that can span multiple environments seamlessly and provide a consistent, stable user experience that positions us for future growth.\n\nFor this question, refer to the EHR Healthcare case study. Due to growing partnerships with new insurance providers, EHR Healthcare needs a solution to streamline creation of secure Google Cloud environments for each provider. You must automate the provisioning and management of these secure environments, ensure each provider environment is consistently configured and managed, and provide a consistent user experience across all providers. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Develop custom Cloud Run functions to automate the provisioning of new Google Cloud environments. Incorporate security measures and pre-defined configurations within the functions to ensure consistency and protection."
			},
			{
				"key": "B",
				"text": "Provision and configure each new environment and resources through the Google Cloud console."
			},
			{
				"key": "C",
				"text": "Leverage Google Kubernetes Engine (GKE) for workload deployments. Use cluster autoscaling and node auto-provisioning features to scale the cluster based on resource usage."
			},
			{
				"key": "D",
				"text": "Utilize Infrastructure as Code (IaC) tools, such as Terraform, to define and manage infrastructure configurations."
			}
		],
		"correct": "D",
		"explanation": "Infrastructure as Code tools such as Terraform define Google Cloud resources as version-controlled configuration and apply reusable, standardized infrastructure definitions. This automates repeatable provisioning and lifecycle management of provider environments while enforcing consistent secure configurations across providers.",
		"learnMore": [{
			"title": "Terraform on Google Cloud overview",
			"url": "https://cloud.google.com/docs/terraform/overview"
		}]
	},
	{
		"id": 347,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/347-designing-for-security-and-compliance",
		"stem": "The team intends to use Gemini Enterprise Agent Platform to build and deploy machine learning models for multiple fraud-detection, product-recommendation, and customer-churn-prediction use cases. You want to strengthen the security posture of the Agent Platform and Workbench environment by limiting data exfiltration. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Enable Private Google Access for the VPC network to allow Agent Platform services to access public Google services without traversing the public internet."
			},
			{
				"key": "B",
				"text": "Enable VPC Flow Logs to monitor network traffic to and from Agent Platform services and to identify suspicious activity."
			},
			{
				"key": "C",
				"text": "Create a service perimeter and include ml.googleapis.com and document.googleapis.com as protected services."
			},
			{
				"key": "D",
				"text": "Create a service perimeter and include aiplatform.googleapis.com and notebooks.googleapis.com as protected services."
			}
		],
		"correct": "D",
		"explanation": "VPC Service Controls service perimeters mitigate data-exfiltration risk by restricting access to protected Google Cloud services. Agent Platform uses aiplatform.googleapis.com, and Agent Platform Workbench uses notebooks.googleapis.com; protecting both APIs in the perimeter applies the required boundary to the stated environment.",
		"learnMore": [{
			"title": "Supported products and limitations — VPC Service Controls",
			"url": "https://docs.cloud.google.com/vpc-service-controls/docs/supported-products"
		}, {
			"title": "Service perimeter details and configuration — VPC Service Controls",
			"url": "https://docs.cloud.google.com/vpc-service-controls/docs/service-perimeters"
		}]
	},
	{
		"id": 348,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/348-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company has decided to make a major revision to its API to create better experiences for its developers. It must keep the old API version available and deployable while letting new customers and testers try the new API. The company wants to retain the same SSL and DNS records to serve both APIs.\n\nWhat should it do?",
		"choices": [
			{
				"key": "A",
				"text": "Configure a new load balancer for the new version of the API"
			},
			{
				"key": "B",
				"text": "Reconfigure old clients to use a new endpoint for the new API"
			},
			{
				"key": "C",
				"text": "Have the old API forward traffic to the new API based on the path"
			},
			{
				"key": "D",
				"text": "Use separate backend pools for each API path behind the load balancer"
			}
		],
		"correct": "D",
		"explanation": "Path-based routing on an application gateway or load balancer maps distinct URL paths to separate backend pools while preserving a shared frontend listener, DNS name, and SSL configuration. This allows the old and new API versions to remain independently deployable behind the same public endpoint. Microsoft Azure Application Gateway supports routing requests from specific URL paths to specific backend pools.",
		"learnMore": [{
			"title": "Azure Application Gateway URL-based content routing overview",
			"url": "https://learn.microsoft.com/en-us/azure/application-gateway/url-route-overview"
		}, {
			"title": "Azure Application Gateway request routing rules",
			"url": "https://learn.microsoft.com/en-us/azure/application-gateway/configuration-request-routing-rules"
		}]
	},
	{
		"id": 349,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/349-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "For this question, refer to the TerramEarth case study. A new architecture that writes all incoming data to BigQuery has been introduced. You find that the data is dirty and want to ensure data quality automatically every day while controlling cost.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set up a streaming Cloud Dataflow job, receiving data by the ingestion process. Clean the data in a Cloud Dataflow pipeline."
			},
			{
				"key": "B",
				"text": "Create a Cloud Function that reads data from BigQuery and cleans it. Trigger the Cloud Function from a Compute Engine instance."
			},
			{
				"key": "C",
				"text": "Create a SQL statement on the data in BigQuery, and save it as a view. Run the view daily, and save the result to a new table."
			},
			{
				"key": "D",
				"text": "Use Cloud Dataprep and configure the BigQuery tables as the source. Schedule a daily job to clean the data."
			}
		],
		"correct": "D",
		"explanation": "Cloud Dataprep is a managed data-preparation service for exploring, cleaning, and transforming data, including data sourced from BigQuery. A recurring scheduled job performs the cleansing daily without maintaining an always-running streaming pipeline or custom Compute Engine–based orchestration.",
		"learnMore": [{
			"title": "Scheduling and sampling arrive for Google Cloud Dataprep",
			"url": "https://cloud.google.com/blog/products/gcp/scheduling-and-sampling-arrive-for-google-cloud-dataprep"
		}, {
			"title": "Improving data quality for machine learning and analytics with Cloud Dataprep",
			"url": "https://cloud.google.com/blog/products/gcp/improving-data-quality-for-machine-learning-and-analytics-with-cloud-dataprep"
		}]
	},
	{
		"id": 350,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/350-ensuring-solution-and-operations-excellence",
		"stem": "You are creating a continuous-deployment pipeline for a project held in a Git source repository and want to make sure code changes are verified before they are deployed to production. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Use Spinnaker to deploy builds to production using the red/black deployment strategy so that changes can easily be rolled back."
			},
			{
				"key": "B",
				"text": "Use Spinnaker to deploy builds to production and run tests on production deployments."
			},
			{
				"key": "C",
				"text": "Use Jenkins to build the staging branches and the master branch. Build and deploy changes to production for 10% of users before doing a complete rollout."
			},
			{
				"key": "D",
				"text": "Use Jenkins to monitor tags in the repository. Deploy staging tags to a staging environment for testing. After testing, tag the repository for production and deploy that to the production environment."
			}
		],
		"correct": "D",
		"explanation": "A deployment pipeline should promote the same identified revision through a staging environment for testing before releasing it to production. Tag-based promotion provides a controlled, traceable way to deploy the tested revision to each environment. Continuous-delivery guidance commonly deploys artifacts to preproduction environments for end-to-end tests and updates production only after those tests succeed.",
		"learnMore": [{
			"title": "Design Dataflow pipeline workflows",
			"url": "https://docs.cloud.google.com/dataflow/docs/guides/pipeline-workflows"
		}]
	},
	{
		"id": 351,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/351-ensuring-solution-and-operations-excellence",
		"stem": "You are building a microservices application on Google Kubernetes Engine. During testing, you need to validate how your application behaves if a particular microservice suddenly crashes. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Add a taint to one of the nodes of the Kubernetes cluster. For the specific microservice, configure a pod anti-affinity label that has the name of the tainted node as a value."
			},
			{
				"key": "B",
				"text": "Use Istio's fault injection on the particular microservice whose faulty behavior you want to simulate."
			},
			{
				"key": "C",
				"text": "Destroy one of the nodes of the Kubernetes cluster to observe the behavior."
			},
			{
				"key": "D",
				"text": "Configure Istio's traffic management features to steer the traffic away from a crashing microservice."
			}
		],
		"correct": "B",
		"explanation": "Istio fault injection can introduce abort faults that emulate an upstream microservice failure, allowing the application’s resilience and recovery behavior to be tested safely at the application layer. Istio Fault Injection",
		"learnMore": [{
			"title": "Istio Fault Injection",
			"url": "https://istio.io/latest/docs/tasks/traffic-management/fault-injection/"
		}]
	},
	{
		"id": 352,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/352-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company has an application running on App Engine that lets users upload music files and share them with other people. You want users to upload files directly to Cloud Storage from their browser session, without passing the payload through the backend. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set a CORS configuration in the target Cloud Storage bucket where the base URL of the App Engine application is an allowed origin.2. Use the Cloud Storage Signed URL feature to generate a POST URL."
			},
			{
				"key": "B",
				"text": "Set a CORS configuration in the target Cloud Storage bucket where the base URL of the App Engine application is an allowed origin.2. Assign the Cloud Storage WRITER role to users who upload files."
			},
			{
				"key": "C",
				"text": "Use the Cloud Storage Signed URL feature to generate a POST URL.2. Use App Engine default credentials to sign requests against Cloud Storage."
			},
			{
				"key": "D",
				"text": "Assign the Cloud Storage WRITER role to users who upload files.2. Use App Engine default credentials to sign requests against Cloud Storage."
			}
		],
		"correct": "A",
		"explanation": "Cloud Storage CORS configuration allows the browser application at the App Engine origin to make direct cross-origin upload requests. A signed POST URL or policy grants time-limited, constrained permission for the browser to upload without assigning Cloud Storage writer permissions to every user or routing file payloads through the backend.",
		"learnMore": [{
			"title": "Cloud Storage signed URLs",
			"url": "https://docs.cloud.google.com/storage/docs/access-control/signed-urls"
		}, {
			"title": "Set up and view CORS configurations",
			"url": "https://docs.cloud.google.com/storage/docs/using-cors"
		}]
	},
	{
		"id": 353,
		"status": "Retired",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/353-ensuring-solution-and-operations-excellence",
		"stem": "Refer to the Helicopter Racing League (HRL) case study. The HRL development team publishes a new version of its predictive capability application to a repository every Tuesday at 3 a.m. UTC. HRL's security team has created an in-house penetration-testing Cloud Function named Airwolf.\n\nThe security team wants Airwolf to run against the predictive capability application immediately after its release each Tuesday. You need to configure Airwolf to run on this recurring weekly cadence. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Set up Cloud Tasks and a Cloud Storage bucket that triggers a Cloud Function."
			},
			{
				"key": "B",
				"text": "Set up a Cloud Logging sink and a Cloud Storage bucket that triggers a Cloud Function."
			},
			{
				"key": "C",
				"text": "Configure the deployment job to notify a Pub/Sub queue that triggers a Cloud Function."
			},
			{
				"key": "D",
				"text": "Set up Identity and Access Management (IAM) and Confidential Computing to trigger a Cloud Function."
			}
		],
		"correct": "C",
		"explanation": "A deployment job can publish a Pub/Sub message when the application release completes, and a Pub/Sub-triggered Cloud Function runs in response to that event. This ties the penetration test directly to the actual release, ensuring it runs as soon as the released version is available rather than relying on an unrelated storage, logging, IAM, or confidential-computing mechanism.",
		"learnMore": [{
			"title": "Configure a Cloud Run functions trigger with Pub/Sub",
			"url": "https://docs.cloud.google.com/pubsub/docs/use-with-cloud-function-triggers"
		}, {
			"title": "Subscribe to build notifications",
			"url": "https://docs.cloud.google.com/build/docs/subscribe-build-notifications"
		}]
	},
	{
		"id": 354,
		"status": "Verified",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/354-managing-implementation",
		"stem": "You use a GitHub repository for your application’s source code. You want to establish an efficient, secure continuous-deployment process that automatically builds and deploys the application to Cloud Run whenever a pull request is merged. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create a GitHub webhook trigger in Cloud Build. Once a pull request is merged, trigger Cloud Build to build a container image and save it in Artifact Registry. Use Config Sync to deploy the application to Cloud Run."
			},
			{
				"key": "B",
				"text": "Create a workflow using GitHub Actions to build and deploy the application to Cloud Run once a pull request is merged. The workflow will use a service account key checked in with your source code for deployment permission."
			},
			{
				"key": "C",
				"text": "Create a GitHub Enterprise trigger in Cloud Build. Once a pull request is merged, trigger Cloud Build to build and deploy the application to Cloud Run. Save the deployment credential to Secret Manager."
			},
			{
				"key": "D",
				"text": "Connect your repository using the Cloud Build GitHub app. Create a trigger in Cloud Build. Once a pull request is merged, trigger Cloud Build to build and deploy the application to Cloud Run."
			}
		],
		"correct": "D",
		"explanation": "Cloud Build’s GitHub app integration supports triggers for repository events, including pushes. A pull request merge pushes the merged commit to its target branch, so a branch-push trigger can invoke a build configuration that builds the container image and deploys it to Cloud Run. This uses Cloud Build’s managed authentication and avoids committing long-lived service-account keys to source control.",
		"learnMore": [{
			"title": "Building repositories from GitHub",
			"url": "https://docs.cloud.google.com/build/docs/automating-builds/github/build-repos-from-github?hl=en"
		}, {
			"title": "Deploying to Cloud Run using Cloud Build",
			"url": "https://docs.cloud.google.com/build/docs/deploying-builds/deploy-cloud-run"
		}]
	},
	{
		"id": 355,
		"status": "Retired",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/355-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Mountkirk Games is asking you to design its new testing strategy. How should test coverage differ from that of its existing backends on the other platforms?",
		"choices": [
			{
				"key": "A",
				"text": "Tests should scale well beyond the prior approaches"
			},
			{
				"key": "B",
				"text": "Unit tests are no longer required, only end-to-end tests"
			},
			{
				"key": "C",
				"text": "Tests should be applied after the release is in the production environment"
			},
			{
				"key": "D",
				"text": "Tests should include directly testing the Google Cloud Platform (GCP) infrastructure"
			}
		],
		"correct": "D",
		"explanation": "Testing for a cloud-based backend should directly validate the GCP infrastructure it depends on, including its provisioned configuration, permissions, networking, and service integrations, because infrastructure behavior is part of the delivered system.",
		"learnMore": []
	},
	{
		"id": 356,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/356-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "For this item, refer to the Altostrat Media case study. Altostrat must analyze the performance of its media-processing pipeline running on a Java-based Cloud Run function. Select the most effective tool for this task. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Query logs in Cloud Logging."
			},
			{
				"key": "B",
				"text": "Analyze the data via Cloud Profiler."
			},
			{
				"key": "C",
				"text": "Instrument the code to use Cloud Trace."
			},
			{
				"key": "D",
				"text": "Inspect data from Snapshot Debugger."
			}
		],
		"correct": "C",
		"explanation": "Cloud Trace supports Cloud Run functions and is designed to analyze request latency and dependencies. Adding instrumentation creates custom spans that measure time spent in specific processing stages, enabling performance analysis within the Java media-processing pipeline. Cloud Profiler's supported Java environments do not include Cloud Run.",
		"learnMore": [{
			"title": "Using distributed tracing | Cloud Run",
			"url": "https://cloud.google.com/run/docs/trace"
		}, {
			"title": "Profiling Java applications | Cloud Profiler",
			"url": "https://cloud.google.com/profiler/docs/profiling-java"
		}]
	},
	{
		"id": 357,
		"status": "Verified",
		"topic": "Designing for security and compliance",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/357-designing-for-security-and-compliance",
		"stem": "You are developing the access-control strategy for a new system that will store highly sensitive financial reports across a set of Cloud Storage buckets. Each bucket contains a particular type of sensitive data. Your company uses Google Workspace, and Google Groups manage all employee roles. The design must let members of these groups access only the reports they are authorized to view. The company's governance policy has two additional critical requirements:\n\nAll access must be directly associated with an employee's corporate identity to provide clear audit trails.\n\nThe access model must be straightforward to operate and scalable.\n\nWhat should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Grant the IAM role roles/storage.objectAdmin to all authorized Google Groups to simplify permission management."
			},
			{
				"key": "B",
				"text": "Enable uniform bucket-level access on the buckets, and grant predefined Storage IAM roles to the Google Groups."
			},
			{
				"key": "C",
				"text": "Generate and distribute time-limited signed URLs to grant users temporary, per-object access."
			},
			{
				"key": "D",
				"text": "Maintain fine-grained access control, and use default object ACLs to grant the required permissions to the Google Groups."
			}
		],
		"correct": "B",
		"explanation": "Uniform bucket-level access centralizes Cloud Storage authorization in bucket-level IAM and disables ACL-based access. Binding appropriately scoped predefined Storage IAM roles to Google Groups lets Google Workspace-managed membership govern access under employees’ corporate identities, while avoiding the operational complexity and unintended exposure risks of per-object ACLs. Signed URLs are bearer credentials rather than employee-identity-based authorization, and Storage Object Admin grants more object permissions than a least-privilege design generally requires.",
		"learnMore": [{
			"title": "Uniform bucket-level access | Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/uniform-bucket-level-access"
		}, {
			"title": "IAM roles for Cloud Storage",
			"url": "https://docs.cloud.google.com/storage/docs/access-control/iam-roles"
		}]
	},
	{
		"id": 358,
		"status": "Verified",
		"topic": "Ensuring solution and operations excellence",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/358-ensuring-solution-and-operations-excellence",
		"stem": "Your development teams deploy new versions of games that run on Google Kubernetes Engine (GKE) every day. You want to create service level indicators (SLIs) to assess the quality of these new versions from the user’s perspective. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Create CPU Utilization and Request Latency as service level indicators."
			},
			{
				"key": "B",
				"text": "Create GKE CPU Utilization and Memory Utilization as service level indicators."
			},
			{
				"key": "C",
				"text": "Create Request Latency and Error Rate as service level indicators."
			},
			{
				"key": "D",
				"text": "Create Server Uptime and Error Rate as service level indicators."
			}
		],
		"correct": "C",
		"explanation": "Request latency measures the responsiveness experienced by users, and error rate measures unsuccessful requests and therefore user-visible availability. Google Cloud identifies response latency and successful-versus-total request ratios as standard SLI bases; CPU, memory, and server uptime are indirect infrastructure measures rather than direct user-experience indicators.",
		"learnMore": [{
			"title": "Concepts in service monitoring",
			"url": "https://docs.cloud.google.com/stackdriver/docs/solutions/slo-monitoring"
		}, {
			"title": "Define reliability based on user-experience goals",
			"url": "https://docs.cloud.google.com/architecture/framework/reliability/define-reliability-based-on-user-experience-goals"
		}]
	},
	{
		"id": 359,
		"status": "Verified",
		"topic": "Analyzing and optimizing technical and business processes",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/359-analyzing-and-optimizing-technical-and-business-processes",
		"stem": "Your ecommerce web application has many products containing pictures and videos. You need to improve the application's page-load speed and lower latency for customer requests. What should you do?",
		"choices": [
			{
				"key": "A",
				"text": "Deploy your application to Cloud Run and enable concurrency."
			},
			{
				"key": "B",
				"text": "Use Memorystore for Redis."
			},
			{
				"key": "C",
				"text": "Implement CDN with the application's external Application Load Balancer."
			},
			{
				"key": "D",
				"text": "Change the database from Bigtable to Spanner."
			},
			{
				"key": "E",
				"text": "Deploy your application to a GKE Autopilot cluster instead of a regular GKE cluster."
			}
		],
		"correct": "BC",
		"explanation": "Cloud CDN caches cacheable static content, including images and videos, at Google edge locations close to users when used with an external Application Load Balancer, reducing latency and backend requests. Memorystore for Redis supplies low-latency, in-memory caching for frequently accessed application data, pages, queries, or sessions.",
		"learnMore": [{
			"title": "Memorystore for Redis overview",
			"url": "https://docs.cloud.google.com/memorystore/docs/redis/memorystore-for-redis-overview"
		}, {
			"title": "Faster web performance and improved web protection for load balancing",
			"url": "https://docs.cloud.google.com/load-balancing/docs/tutorials/faster-performance-improved-protection"
		}]
	},
	{
		"id": 360,
		"status": "Retired",
		"topic": "Managing implementation",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/360-managing-implementation",
		"stem": "Refer to the Mountkirk Games case study. Mountkirk Games wants to move from its current analytics and statistics reporting model to one that satisfies its technical requirements on Google Cloud Platform.\n\nWhich two actions should be included in their migration plan?",
		"choices": [
			{
				"key": "A",
				"text": "Evaluate the impact of migrating their current batch ETL code to Cloud Dataflow."
			},
			{
				"key": "B",
				"text": "Write a schema migration plan to denormalize data for better performance in BigQuery."
			},
			{
				"key": "C",
				"text": "Draw an architecture diagram that shows how to move from a single MySQL database to a MySQL cluster."
			},
			{
				"key": "D",
				"text": "Load 10 TB of analytics data from a previous game into a Cloud SQL instance, and run test queries against the full dataset to confirm that they complete successfully."
			},
			{
				"key": "E",
				"text": "Integrate Cloud Armor to defend against possible SQL injection attacks in analytics files uploaded to Cloud Storage."
			}
		],
		"correct": "AB",
		"explanation": "Cloud Dataflow supports batch processing pipelines, so the effect of moving existing batch ETL code to Dataflow should be evaluated. BigQuery performance can benefit from denormalized schemas, particularly through nested and repeated fields that reduce expensive joins in analytics workloads.",
		"learnMore": [{
			"title": "Work with Dataflow Data Pipelines",
			"url": "https://docs.cloud.google.com/dataflow/docs/guides/data-pipelines"
		}, {
			"title": "Use nested and repeated fields",
			"url": "https://docs.cloud.google.com/bigquery/docs/best-practices-performance-nested?hl=en"
		}]
	},
	{
		"id": 361,
		"status": "Verified",
		"topic": "Designing and planning a cloud solution architecture",
		"source": "https://examcademy.com/exams/google/professional-cloud-architect/q/361-designing-and-planning-a-cloud-solution-architecture",
		"stem": "Your company runs a global e-commerce application deployed on Compute Engine instances across multiple regions. Users access the application from around the world. You need to route users to the closest region, provide SSL termination, integrate with a CDN, and support backend autoscaling. Which load balancing solution should you choose?",
		"choices": [
			{
				"key": "A",
				"text": "Global external proxy Network Load Balancer (SSL proxy)"
			},
			{
				"key": "B",
				"text": "Global external Application Load Balancer"
			},
			{
				"key": "C",
				"text": "Regional external passthrough Network Load Balancer"
			},
			{
				"key": "D",
				"text": "Regional internal passthrough Network Load Balancer"
			}
		],
		"correct": "B",
		"explanation": "A global external Application Load Balancer provides a single global anycast frontend, routes HTTP(S) requests to suitable regional backends, terminates TLS, integrates with Cloud CDN, and supports autoscaled instance-group backends. The proxy and regional network load balancers do not provide this complete HTTP(S), CDN, and global-routing combination.",
		"learnMore": [{
			"title": "Google Cloud global external Application Load Balancer",
			"url": "https://cloud.google.com/load-balancing/docs/https"
		}, {
			"title": "Cloud CDN overview",
			"url": "https://cloud.google.com/cdn/docs/overview"
		}]
	}
];
var pca_questions_default = {
	version: 1,
	source,
	total: 361,
	questions
};
//#endregion
export { pca_questions_default as default, questions, source, total, version };
