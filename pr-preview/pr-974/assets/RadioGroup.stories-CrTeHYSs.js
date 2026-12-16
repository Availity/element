import{j as o}from"./iframe-B384aPez.js";import{C as p}from"./RadioGroup-BYXg7Xzn.js";import{B as m}from"./index-BSgWfHIy.js";import{P as l}from"./index-DsWoNNdi.js";import{T as n}from"./index-Ckw05yKP.js";import{c as e,d as i}from"./index-NQcJqDu6.js";import{G as d}from"./index-DzxUvaL6.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-CqoD5vFo.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-g0tqDzAs.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-DSKynERT.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-DqgVtJFE.js";import"./styled-BJ9zdqdj.js";import"./IconButton-Dckbvkm0.js";import"./memoTheme-CcMT2Bsm.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DgeXloZi.js";import"./useTimeout-CtiSBrQy.js";import"./TransitionGroupContext-Byup8raJ.js";import"./useForkRef-DyLv1rkU.js";import"./useEventCallback-BADunhPx.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-BrPoROwM.js";import"./Tooltip-BpIyHHMH.js";import"./useTheme-ww1U2TY_.js";import"./useSlot-Byh22vPl.js";import"./mergeSlotProps-DrlQcDyE.js";import"./useControlled-BI7nF9xB.js";import"./getReactElementRef-CYknutzo.js";import"./Portal-DPDutv59.js";import"./utils-CYWGzmHR.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-CTuL-zkT.js";import"./Button-DCvkBzCO.js";import"./Paper-BkjVUc9U.js";import"./Typography-DtKovb68.js";import"./index-MVgG_W0q.js";import"./index-eIAed0hV.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-BNDI0jxQ.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LI1C2qyQ.js";import"./formControlState-Dq1zat_P.js";import"./Select-ClbUQzd-.js";import"./SelectFocusSourceContext-CoP4xxWT.js";import"./Popover-B1VrT_Y6.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-DMUcmqIT.js";import"./debounce-Be36O1Ab.js";import"./Modal-Ch8SZg7K.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Dar7RSE6.js";import"./Fade-BU0hCqrn.js";import"./List-06DRYawv.js";import"./createSvgIcon-j9GN7y5f.js";import"./OutlinedInput-BWn67iEV.js";import"./FormHelperText-BwbuBPed.js";import"./FormControlLabel-DE4bWPPB.js";import"./Switch-pwgdLWSq.js";import"./SwitchBase-BemqEY2S.js";import"./Radio-1jy8e7Nh.js";import"./RadioGroup-DCZofUsT.js";import"./FormGroup-CpGh1Ijl.js";import"./Stack-CF1xKPh8.js";import"./styled-CMtRWN-Q.js";import"./Box-Bbz5TbDq.js";import"./Divider-BmYk4NJ3.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-CL3Td84G.js";import"./Container-ChE1aILn.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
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
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
