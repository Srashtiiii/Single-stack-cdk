import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as ecs from 'aws-cdk-lib/aws-ecs';

// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class SingleStackCdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);
    
 const vpc = new ec2.Vpc(this, 'MyVpc', { maxAzs: 2 });

    // S3 Bucket
    const bucket = new s3.Bucket(this, 'MyBucket');

    // ECS Cluster
    const cluster = new ecs.Cluster(this, 'MyCluster', { vpc });


    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'SingleStackCdkQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });





  }
}
