import{j as e}from"./iframe-B384aPez.js";import{C as a}from"./TextField-B-r3-bPN.js";import{B as s}from"./index-BSgWfHIy.js";import{P as l}from"./index-DsWoNNdi.js";import{T as d}from"./index-Ckw05yKP.js";import{G as n}from"./index-DzxUvaL6.js";import{T as c,a as h}from"./Types-KT_38BI3.js";import{u as p,F as u}from"./index.esm-CqoD5vFo.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Drhk0M_a.js";import"./index-NQcJqDu6.js";import"./index-MVgG_W0q.js";import"./index-eIAed0hV.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BNDI0jxQ.js";import"./memoTheme-CcMT2Bsm.js";import"./styled-BJ9zdqdj.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LI1C2qyQ.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DSKynERT.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-ClbUQzd-.js";import"./SelectFocusSourceContext-CoP4xxWT.js";import"./useSlot-Byh22vPl.js";import"./mergeSlotProps-DrlQcDyE.js";import"./useForkRef-DyLv1rkU.js";import"./useSlotProps-CTuL-zkT.js";import"./Popover-B1VrT_Y6.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-DPDutv59.js";import"./useTheme-ww1U2TY_.js";import"./utils-CYWGzmHR.js";import"./TransitionGroupContext-Byup8raJ.js";import"./useTimeout-CtiSBrQy.js";import"./getReactElementRef-CYknutzo.js";import"./mergeSlotProps-DMUcmqIT.js";import"./debounce-Be36O1Ab.js";import"./Modal-Ch8SZg7K.js";import"./useEventCallback-BADunhPx.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Dar7RSE6.js";import"./Fade-BU0hCqrn.js";import"./Paper-BkjVUc9U.js";import"./List-06DRYawv.js";import"./utils-DoM3o7-Q.js";import"./useControlled-BI7nF9xB.js";import"./createSvgIcon-j9GN7y5f.js";import"./OutlinedInput-BWn67iEV.js";import"./FormHelperText-BwbuBPed.js";import"./FormControlLabel-DE4bWPPB.js";import"./Typography-DtKovb68.js";import"./Switch-pwgdLWSq.js";import"./SwitchBase-BemqEY2S.js";import"./ButtonBase-DgeXloZi.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-1jy8e7Nh.js";import"./RadioGroup-DCZofUsT.js";import"./FormGroup-CpGh1Ijl.js";import"./Stack-CF1xKPh8.js";import"./styled-CMtRWN-Q.js";import"./Box-Bbz5TbDq.js";import"./Divider-BmYk4NJ3.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-GAuHSMv_.js";import"./FormControl-g0tqDzAs.js";import"./isMuiElement-DqgVtJFE.js";import"./Grid-CL3Td84G.js";import"./IconButton-Dckbvkm0.js";import"./CircularProgress-BrPoROwM.js";import"./Tooltip-BpIyHHMH.js";import"./Button-DCvkBzCO.js";import"./Container-ChE1aILn.js";const ze={title:"Form Components/Controlled Form/ControlledTextField",component:a,tags:["autodocs"],argTypes:{...h,...c,helperText:{type:"string",table:{category:"Input Props"}}}},o={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",showCharacterCount:!0}},i={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",helperText:"This is some helper text",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",displayOverflowMaxLength:!0,showCharacterCount:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledTextFieldProps) => {
    const methods = useForm({
      values: {
        [args.name]: ''
      }
    });
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledTextField {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledTextField',
    placeholder: 'Name',
    required: true,
    rules: {
      required: 'This field is required.',
      maxLength: {
        value: 10,
        message: 'Too long'
      }
    },
    label: 'TextField Label',
    showCharacterCount: true
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledTextFieldProps) => {
    const methods = useForm({
      values: {
        [args.name]: ''
      }
    });
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledTextField {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledTextField',
    helperText: 'This is some helper text',
    placeholder: 'Name',
    required: true,
    rules: {
      required: 'This field is required.',
      maxLength: {
        value: 10,
        message: 'Too long'
      }
    },
    label: 'TextField Label',
    displayOverflowMaxLength: true,
    showCharacterCount: true
  }
}`,...i.parameters?.docs?.source}}};const De=["_ControlledTextField","_ControlledTextFieldDisplayOverflow"];export{o as _ControlledTextField,i as _ControlledTextFieldDisplayOverflow,De as __namedExportsOrder,ze as default};
