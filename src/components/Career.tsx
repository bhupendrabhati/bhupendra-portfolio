import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Co-Mentor</h4>
                <h5>The CloudAdvisory</h5>
              </div>
              <h3>Present</h3>
            </div>
            <p>
              <ul>
                  <li>Mentoring aspiring Cloud & DevOps engineers on AWS, Docker, Kubernetes, Terraform, and CI/CD through structured training and real-world projects.</li>
                  <li>Delivering hands-on sessions focused on infrastructure provisioning, containerization, and deployment strategies.</li>
                  <li>Guiding learners in designing scalable and secure cloud architectures following industry best practices.</li>
                  <li>Reviewing code and Infrastructure as Code (IaC) implementations to improve automation and reliability.</li>
                  <li>Providing troubleshooting support on Linux, networking, and cloud-related issues.</li>
                  <li>Conducting mock interviews and technical discussions to prepare candidates for Cloud/DevOps roles.</li>
                  <li>Promoting DevOps culture, automation mindset, and continuous improvement practices within the learning community.</li>
              </ul>
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Mid-Level Cloud & DevOps Engineer</h4>
                <h5>Inclination IT Innovation Pvt. Ltd. Jaipur</h5>
              </div>
              <h3>Present</h3>
            </div>
            <p>
              <ul>
                <li>Architected and deployed highly available AWS infrastructure using EC2, RDS, S3, VPC, IAM, EKS, and Load Balancers; designed multi-environment architecture (Dev, QA, UAT, Prod) using Terraform and implemented Infrastructure as Code (IaC) reducing manual provisioning by 80%.</li>
  
               <li>Built end-to-end CI/CD pipelines using Jenkins, GitHub Actions, CodePipeline, and CodeBuild; implemented Docker containerization and orchestrated deployments on Kubernetes (EKS) with blue-green and rolling deployment strategies to minimize downtime.</li>
  
               <li>Configured monitoring and alerting using Prometheus, Grafana, and CloudWatch; implemented RBAC, IAM policies, MFA, and encryption, reducing deployment time by 50%, production incidents by 35%, and optimizing AWS costs through right-sizing and lifecycle policies.</li>
              </ul>
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Associate Cloud & DevOps Engineer</h4>
                <h5>Inclination IT Innovation Pvt. Ltd. Jaipur</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              <ul>
                <li>Supported AWS infrastructure management (EC2, S3, IAM, RDS, VPC).</li>
                <li>Assisted in building CI/CD pipelines using Jenkins.</li>
                <li>Deployed Dockerized applications on EC2 instances.</li>
                <li>Implemented secure networking (subnets, route tables, NAT gateways, security groups).</li>
                <li>Assisted in on-prem to AWS migration projects.</li>
                <li>Performed Linux server administration & troubleshooting.</li>
                <li>Monitored infrastructure performance and ensured SLA compliance.</li>
              </ul>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
